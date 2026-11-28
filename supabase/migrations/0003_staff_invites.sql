-- Team invitations: the owner invites an e-mail address from /admin/team;
-- the person creates their own account at /admin/join and gets access automatically.

create table if not exists public.staff_invites (
  email      text primary key,
  role       staff_role not null default 'editor',
  full_name  text,
  invited_by uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now()
);

alter table public.staff_invites enable row level security;
drop policy if exists invites_staff_read on public.staff_invites;
create policy invites_staff_read on public.staff_invites for select using (is_staff());
drop policy if exists invites_owner_write on public.staff_invites;
create policy invites_owner_write on public.staff_invites for all using (is_owner()) with check (is_owner());

-- Owner: invite (or directly add, when the account already exists).
create or replace function public.invite_staff(p_email text, p_role staff_role, p_name text default null)
returns text language plpgsql security definer set search_path = public as $$
declare
  v_email text := lower(trim(p_email));
  v_id uuid;
begin
  if not is_owner() then raise exception 'not allowed'; end if;
  if v_email !~ '^[^@\s]+@[^@\s]+\.[^@\s]+$' then raise exception 'invalid_email'; end if;

  select id into v_id from auth.users where lower(email) = v_email;
  if v_id is not null then
    insert into staff (user_id, email, full_name, role) values (v_id, v_email, nullif(trim(p_name), ''), p_role)
    on conflict (user_id) do update set role = excluded.role, full_name = coalesce(excluded.full_name, staff.full_name);
    delete from staff_invites where email = v_email;
    return 'added';
  end if;

  insert into staff_invites (email, role, full_name, invited_by) values (v_email, p_role, nullif(trim(p_name), ''), auth.uid())
  on conflict (email) do update set role = excluded.role, full_name = excluded.full_name, invited_by = excluded.invited_by, created_at = now();
  return 'invited';
end $$;

-- Signed-in user: turn a pending invitation for their (confirmed) e-mail into team access.
create or replace function public.claim_invite()
returns boolean language plpgsql security definer set search_path = public as $$
declare
  v_email text;
  v_inv staff_invites%rowtype;
begin
  select lower(email) into v_email from auth.users where id = auth.uid() and email_confirmed_at is not null;
  if v_email is null then return false; end if;
  select * into v_inv from staff_invites where email = v_email;
  if not found then return false; end if;
  insert into staff (user_id, email, full_name, role) values (auth.uid(), v_email, v_inv.full_name, v_inv.role)
  on conflict (user_id) do nothing;
  delete from staff_invites where email = v_email;
  return true;
end $$;

-- Anyone: is this address invited? (lets /admin/join refuse sign-ups that would never get access)
create or replace function public.is_invited(p_email text)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from staff_invites where email = lower(trim(p_email)));
$$;

-- Owner: keep at least one owner.
create or replace function public.protect_last_owner() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if (tg_op = 'DELETE' and old.role = 'owner') or (tg_op = 'UPDATE' and old.role = 'owner' and new.role <> 'owner') then
    if (select count(*) from staff where role = 'owner' and user_id <> old.user_id) = 0 then
      raise exception 'last_owner';
    end if;
  end if;
  return coalesce(new, old);
end $$;
drop trigger if exists staff_protect_last_owner on public.staff;
create trigger staff_protect_last_owner before update or delete on public.staff
  for each row execute function public.protect_last_owner();

grant execute on function public.invite_staff(text, staff_role, text) to authenticated;
grant execute on function public.claim_invite() to authenticated;
grant execute on function public.is_invited(text) to anon, authenticated;
