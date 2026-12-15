import type { Locale } from "@/i18n/config";

/**
 * "De l'arbre au flacon" — the argan process, step by step.
 * Steps without a real photo show a drawn illustration (see icon). To use a real photo of the
 * cooperative, drop it in public/images/process/ and set `photo` on the step.
 * To add a short film, set `video` (an .mp4 in public/videos/ or a YouTube "embed" URL).
 * Portraits of the women: add them to `women` ONLY with each woman's consent.
 */

type L = Record<Locale, string>;

export type ProcessStep = {
  key: string;
  icon: "tree" | "sun" | "stones" | "fire" | "press" | "bottle";
  photo?: string;
  /** true for free stock photos (not taken at the cooperative): shows "Photo d'illustration" */
  illustrative?: boolean;
  title: L;
  text: L;
  note?: L;
};

export const processVideo: string | null = null;

export const women: { name: string; role: L; photo: string; quote?: L }[] = [];

export const processText = {
  nav: { fr: "De l’arbre au flacon", en: "From tree to bottle", ar: "من الشجرة إلى القارورة" } as L,
  metaTitle: { fr: "De l’arbre au flacon : comment est faite l’huile d’argan", en: "From tree to bottle: how argan oil is made", ar: "من الشجرة إلى القارورة: كيف يُصنع زيت الأركان" } as L,
  metaDescription: {
    fr: "Cueillette, séchage, concassage à la main, pressage à froid et mise en flacon : découvrez le savoir-faire des femmes derrière l’huile d’argan Arganista.",
    en: "Harvest, sun-drying, hand-cracking, cold pressing and bottling: discover the women’s know-how behind Arganista argan oil.",
    ar: "الجني، التجفيف، التكسير باليد، العصر على البارد والتعبئة: اكتشفي مهارة النساء وراء زيت أركان أركانيستا.",
  } as L,
  eyebrow: { fr: "Notre savoir-faire", en: "Our know-how", ar: "مهارتنا" } as L,
  title: { fr: "De l’arbre au flacon", en: "From tree to bottle", ar: "من الشجرة إلى القارورة" } as L,
  lead: {
    fr: "L’arganier ne pousse qu’au Maroc. De son fruit à votre flacon, il faut des semaines de patience et des gestes que les femmes se transmettent de mère en fille.",
    en: "The argan tree grows only in Morocco. From its fruit to your bottle takes weeks of patience and gestures passed down from mother to daughter.",
    ar: "شجرة الأركان لا تنبت إلا في المغرب. من ثمرتها إلى قارورتك، أسابيع من الصبر وحركات تتوارثها النساء من الأم إلى البنت.",
  } as L,
  illustrative: { fr: "Photo d’illustration", en: "Illustrative photo", ar: "صورة توضيحية" } as L,
  stepLabel: { fr: "Étape", en: "Step", ar: "المرحلة" } as L,
  filmTitle: { fr: "Le geste en images", en: "The craft on film", ar: "الحرفة بالصور" } as L,
  womenEyebrow: { fr: "Les mains derrière chaque flacon", en: "The hands behind every bottle", ar: "الأيادي وراء كل قارورة" } as L,
  womenTitle: { fr: "Les femmes de la coopérative", en: "The women of the cooperative", ar: "نساء التعاونية" } as L,
  womenText: {
    fr: "Arganista est née d’une coopérative de femmes de la vallée de l’Ourika. Leur travail fait vivre leurs familles et garde vivant un savoir-faire amazigh. Chaque achat soutient directement ce travail.",
    en: "Arganista was born from a women’s cooperative in the Ourika Valley. Their work supports their families and keeps an Amazigh craft alive. Every purchase directly supports this work.",
    ar: "وُلدت أركانيستا من تعاونية نسائية في وادي أوريكا. عملهن يعيل أسرهن ويحافظ على مهارة أمازيغية حيّة. كل شراء يدعم هذا العمل مباشرة.",
  } as L,
  womenSoon: {
    fr: "Bientôt ici : les portraits des femmes qui ont accepté de se présenter.",
    en: "Coming soon: portraits of the women who agreed to introduce themselves.",
    ar: "قريبًا هنا: صور النساء اللواتي قبلن التعريف بأنفسهن.",
  } as L,
  visit: { fr: "Voir le geste en vrai : visitez la boutique", en: "See it for real: visit the shop", ar: "شاهدي الحرفة على أرض الواقع: زوري المتجر" } as L,
  shop: { fr: "Découvrir nos huiles", en: "Discover our oils", ar: "اكتشفي زيوتنا" } as L,
};

export const processSteps: ProcessStep[] = [
  {
    key: "cueillette",
    icon: "tree",
    photo: "/images/process/cueillette.jpg", // Pixabay (free licence)
    illustrative: true,
    title: { fr: "La cueillette", en: "The harvest", ar: "الجني" },
    text: {
      fr: "En été, les fruits mûrs de l’arganier tombent d’eux-mêmes. On les ramasse au sol, à la main, sans abîmer l’arbre.",
      en: "In summer, the ripe argan fruits fall on their own. They are gathered from the ground by hand, without harming the tree.",
      ar: "في الصيف، تسقط ثمار الأركان الناضجة من تلقاء نفسها. تُجمع من الأرض باليد دون الإضرار بالشجرة.",
    },
  },
  {
    key: "sechage",
    icon: "sun",
    photo: "/images/process/sechage.jpg", // Pixabay (free licence)
    illustrative: true,
    title: { fr: "Le séchage", en: "Sun-drying", ar: "التجفيف" },
    text: {
      fr: "Les fruits sèchent plusieurs semaines au soleil, puis on retire la pulpe pour garder la noix, très dure.",
      en: "The fruits dry in the sun for several weeks, then the pulp is removed to keep the very hard nut.",
      ar: "تجف الثمار لأسابيع تحت الشمس، ثم يُزال اللب للاحتفاظ بالجوزة الصلبة جدًا.",
    },
  },
  {
    key: "concassage",
    icon: "stones",
    photo: "/images/process/concassage.jpg", // Pixabay (free licence)
    illustrative: true,
    title: { fr: "Le concassage à la main", en: "Cracking by hand", ar: "التكسير باليد" },
    text: {
      fr: "C’est l’étape la plus délicate : assises en cercle, les femmes cassent chaque noix entre deux pierres pour en sortir les amandons, sans les briser.",
      en: "The most delicate step: sitting in a circle, the women crack each nut between two stones to free the kernels without breaking them.",
      ar: "أدق مرحلة: تجلس النساء في حلقة ويكسرن كل جوزة بين حجرين لاستخراج اللوز دون كسره.",
    },
  },
  {
    key: "torrefaction",
    icon: "fire",
    title: { fr: "La torréfaction", en: "Roasting", ar: "التحميص" },
    text: {
      fr: "Pour l’huile alimentaire et l’amlou, les amandons sont doucement torréfiés : c’est ce qui donne ce goût de noisette.",
      en: "For edible oil and amlou, the kernels are gently roasted, which gives that nutty taste.",
      ar: "بالنسبة للزيت الغذائي والأملو، يُحمَّص اللوز بلطف، وهذا ما يمنحه نكهة البندق.",
    },
    note: {
      fr: "L’huile cosmétique, elle, n’est pas torréfiée.",
      en: "Cosmetic oil is not roasted.",
      ar: "أما الزيت التجميلي فلا يُحمَّص.",
    },
  },
  {
    key: "pressage",
    icon: "press",
    photo: "/images/ambiance/oil-pour.jpg",
    illustrative: true,
    title: { fr: "Le pressage à froid", en: "Cold pressing", ar: "العصر على البارد" },
    text: {
      fr: "Les amandons sont pressés à froid. L’huile repose, puis elle est filtrée pour garder toute sa pureté.",
      en: "The kernels are cold-pressed. The oil rests, then it is filtered to keep it pure.",
      ar: "يُعصر اللوز على البارد. يُترك الزيت ليرتاح، ثم يُصفّى للحفاظ على نقائه.",
    },
  },
  {
    key: "flacon",
    icon: "bottle",
    photo: "/images/boutique/etageres.jpg",
    title: { fr: "La mise en flacon", en: "Bottling", ar: "التعبئة" },
    text: {
      fr: "L’huile est mise en flacon et étiquetée, puis rejoint les étagères de notre boutique à Setti Fadma… et votre salle de bain.",
      en: "The oil is bottled and labelled, then joins the shelves of our shop in Setti Fadma… and your bathroom.",
      ar: "يُعبأ الزيت ويُلصق عليه الملصق، ثم ينضم إلى رفوف متجرنا في ستي فاطمة… وإلى حمّامك.",
    },
  },
];
