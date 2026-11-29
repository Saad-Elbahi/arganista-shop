import type { L } from "@/i18n/config";

/**
 * Free guided beauty advisor: a small decision tree (no AI).
 * Each answer leads to another question or to a result (2-3 catalog products + a routine tip).
 * Products are referenced by slug; any slug missing from the live catalog is simply skipped.
 */

export type Result = { products: string[]; intro: L; tip: L };
export type Option = { id: string; label: L; next?: string; result?: Result; whatsapp?: boolean };
export type Question = { id: string; text: L; options: Option[] };

const t = (fr: string, en: string, ar: string): L => ({ fr, en, ar });

export const START = "need";

export const QUESTIONS: Record<string, Question> = {
  need: {
    id: "need",
    text: t("Que recherchez-vous aujourd’hui ?", "What are you looking for today?", "عن ماذا تبحثين اليوم؟"),
    options: [
      { id: "face", label: t("Soin du visage", "Face care", "العناية بالوجه"), next: "skin" },
      { id: "hair", label: t("Cheveux", "Hair", "الشعر"), next: "hair" },
      { id: "body", label: t("Corps & hammam", "Body & hammam", "الجسم والحمام"), next: "body" },
      { id: "gift", label: t("Idée cadeau", "Gift idea", "فكرة هدية"), next: "budget" },
      {
        id: "food",
        label: t("Produits du terroir", "Pantry goods", "منتجات بلدية"),
        result: {
          products: ["huile-argan-alimentaire", "amlou-beldi"],
          intro: t("Nos saveurs du terroir, préparées par la coopérative :", "Our pantry goods, made by the cooperative:", "منتجاتنا البلدية من إعداد التعاونية:"),
          tip: t(
            "L’huile d’argan torréfiée se déguste crue : sur une salade, un couscous ou avec du pain. L’amlou se tartine au petit-déjeuner.",
            "Roasted argan oil is enjoyed raw: on salads, couscous or with bread. Amlou is a breakfast spread.",
            "زيت الأركان المحمص يُستهلك نيئًا: مع السلطة أو الكسكس أو الخبز. وأملو يُدهن في الفطور.",
          ),
        },
      },
      { id: "other", label: t("Autre question", "Something else", "سؤال آخر"), whatsapp: true },
    ],
  },

  skin: {
    id: "skin",
    text: t("Comment décririez-vous votre peau ?", "How would you describe your skin?", "كيف تصفين بشرتك؟"),
    options: [
      {
        id: "dry",
        label: t("Sèche, elle tiraille", "Dry, feels tight", "جافة، أشعر بالشد"),
        result: {
          products: ["creme-visage-rose", "huile-argan-cosmetique-bio", "gel-nettoyant-visage-aloe-rose"],
          intro: t("Pour nourrir une peau sèche, je vous conseille :", "To nourish dry skin, I recommend:", "لتغذية البشرة الجافة أنصحك بـ:"),
          tip: t(
            "Matin : nettoyez avec le gel, puis la crème à la rose. Soir : 2 à 3 gouttes d’huile d’argan sur la peau encore légèrement humide.",
            "Morning: cleanse with the gel, then the rose cream. Evening: 2–3 drops of argan oil on slightly damp skin.",
            "صباحًا: نظفي بالجل ثم كريم الورد. مساءً: 2 إلى 3 قطرات من زيت الأركان على بشرة رطبة قليلًا.",
          ),
        },
      },
      {
        id: "oily",
        label: t("Mixte à grasse", "Combination to oily", "مختلطة إلى دهنية"),
        result: {
          products: ["gel-nettoyant-visage-aloe-rose", "creme-visage-rose", "pate-ghassouline-rose"],
          intro: t("Pour une peau nette et équilibrée :", "For clear, balanced skin:", "لبشرة نقية ومتوازنة:"),
          tip: t(
            "Nettoyez matin et soir avec le gel, hydratez avec une crème légère, et faites un masque au ghassoul une fois par semaine.",
            "Cleanse morning and evening with the gel, moisturise with a light cream, and use a ghassoul mask once a week.",
            "نظفي صباحًا ومساءً بالجل، رطبي بكريم خفيف، واستعملي قناع الغاسول مرة في الأسبوع.",
          ),
        },
      },
      {
        id: "sensitive",
        label: t("Sensible", "Sensitive", "حساسة"),
        result: {
          products: ["gel-nettoyant-visage-aloe-rose", "creme-visage-rose"],
          intro: t("Une routine douce pour les peaux sensibles :", "A gentle routine for sensitive skin:", "روتين لطيف للبشرة الحساسة:"),
          tip: t(
            "Testez d’abord chaque produit sur une petite zone (pli du coude) pendant 24 h. En cas de rougeurs ou de maladie de peau, demandez l’avis d’un pharmacien ou d’un dermatologue.",
            "First test each product on a small area (inside of the elbow) for 24 h. For redness or a skin condition, ask a pharmacist or dermatologist.",
            "جربي كل منتج أولًا على منطقة صغيرة (ثنية المرفق) لمدة 24 ساعة. في حال احمرار أو مرض جلدي، استشيري صيدليًا أو طبيب جلد.",
          ),
        },
      },
      {
        id: "age",
        label: t("Rides, anti-âge", "Wrinkles, anti-ageing", "التجاعيد، مكافحة الشيخوخة"),
        result: {
          products: ["serum-anti-age-argan-figue-vitamine-e", "creme-anti-rides-argan-rose", "huile-pepins-figue-de-barbarie-bio"],
          intro: t("Notre routine anti-âge naturelle :", "Our natural anti-ageing routine:", "روتيننا الطبيعي لمكافحة علامات التقدم في السن:"),
          tip: t(
            "Le soir : quelques gouttes de sérum, puis la crème anti-rides. Pour une cure intensive, remplacez le sérum par 3 gouttes d’huile de figue de barbarie.",
            "In the evening: a few drops of serum, then the anti-wrinkle cream. For an intensive treatment, swap the serum for 3 drops of prickly pear oil.",
            "مساءً: بضع قطرات من السيروم ثم الكريم المضاد للتجاعيد. لعلاج مكثف، عوضي السيروم بـ3 قطرات من زيت التين الشوكي.",
          ),
        },
      },
      {
        id: "glow",
        label: t("Teint terne", "Dull complexion", "بشرة باهتة"),
        result: {
          products: ["pate-ghassouline-rose", "serum-anti-rides-rose", "gel-nettoyant-visage-aloe-rose"],
          intro: t("Pour retrouver un teint lumineux :", "To bring back radiance:", "لاستعادة إشراقة البشرة:"),
          tip: t(
            "Une fois par semaine, masque au ghassoul à la rose. Chaque soir, le sérum à la rose sur une peau bien nettoyée.",
            "Once a week, a rose ghassoul mask. Every evening, the rose serum on freshly cleansed skin.",
            "مرة في الأسبوع قناع الغاسول بالورد، وكل مساء سيروم الورد على بشرة نظيفة.",
          ),
        },
      },
    ],
  },

  hair: {
    id: "hair",
    text: t("Comment sont vos cheveux ?", "How is your hair?", "كيف هو شعرك؟"),
    options: [
      {
        id: "dry",
        label: t("Secs ou abîmés", "Dry or damaged", "جاف أو متضرر"),
        result: {
          products: ["huile-argan-cosmetique-bio", "shampoing-argan-fleur-oranger"],
          intro: t("Pour nourrir des cheveux secs :", "To nourish dry hair:", "لتغذية الشعر الجاف:"),
          tip: t(
            "Bain d’huile : appliquez l’huile d’argan sur les longueurs 30 minutes avant le shampoing, une à deux fois par semaine.",
            "Oil bath: apply argan oil to the lengths 30 minutes before shampooing, once or twice a week.",
            "حمام الزيت: ضعي زيت الأركان على أطراف الشعر 30 دقيقة قبل الشامبو، مرة أو مرتين في الأسبوع.",
          ),
        },
      },
      {
        id: "frizz",
        label: t("Pointes sèches, frisottis", "Dry ends, frizz", "أطراف جافة، تجعد"),
        result: {
          products: ["huile-argan-cosmetique-bio", "shampoing-argan-fleur-oranger"],
          intro: t("Pour des pointes douces et disciplinées :", "For soft, smooth ends:", "لأطراف ناعمة ومنضبطة:"),
          tip: t(
            "Sur cheveux secs, frottez 1 à 2 gouttes d’huile d’argan entre vos mains et passez-les sur les pointes.",
            "On dry hair, rub 1–2 drops of argan oil between your palms and smooth over the ends.",
            "على الشعر الجاف، افركي قطرة أو قطرتين من زيت الأركان بين يديك ومرريها على الأطراف.",
          ),
        },
      },
      {
        id: "normal",
        label: t("Normaux à gras", "Normal to oily", "عادي إلى دهني"),
        result: {
          products: ["shampoing-argan-fleur-oranger", "pate-ghassouline-fleur-oranger"],
          intro: t("Pour des cheveux légers et frais :", "For light, fresh hair:", "لشعر خفيف ومنعش:"),
          tip: t(
            "Utilisez le shampoing doux au quotidien, et le ghassoul en masque sur le cuir chevelu une fois par semaine.",
            "Use the gentle shampoo daily, and ghassoul as a scalp mask once a week.",
            "استعملي الشامبو اللطيف يوميًا، والغاسول كقناع لفروة الرأس مرة في الأسبوع.",
          ),
        },
      },
    ],
  },

  body: {
    id: "body",
    text: t("Que souhaitez-vous pour votre corps ?", "What would you like for your body?", "ماذا تريدين لجسمك؟"),
    options: [
      {
        id: "hammam",
        label: t("Rituel hammam, gommage", "Hammam ritual, scrub", "طقوس الحمام، تقشير"),
        result: {
          products: ["pate-ghassouline-rose", "pate-ghassouline-fleur-oranger", "huile-argan-cosmetique-bio"],
          intro: t("Le rituel du hammam à la maison :", "The hammam ritual at home:", "طقوس الحمام في البيت:"),
          tip: t(
            "Appliquez la pâte ghassouline sur la peau chaude et humide, laissez poser 5 minutes, rincez. Terminez par quelques gouttes d’huile d’argan.",
            "Apply the ghassoul paste on warm, damp skin, leave for 5 minutes, rinse. Finish with a few drops of argan oil.",
            "ضعي معجون الغاسول على بشرة دافئة ورطبة، اتركيه 5 دقائق ثم اشطفيه. اختمي ببضع قطرات من زيت الأركان.",
          ),
        },
      },
      {
        id: "dry",
        label: t("Peau du corps sèche", "Dry body skin", "بشرة الجسم جافة"),
        result: {
          products: ["huile-argan-cosmetique-bio", "pate-ghassouline-rose"],
          intro: t("Pour une peau du corps douce et nourrie :", "For soft, nourished body skin:", "لبشرة جسم ناعمة ومغذاة:"),
          tip: t(
            "Après la douche, massez l’huile d’argan sur la peau encore humide. Le format 100 ml est le plus pratique pour le corps.",
            "After showering, massage argan oil into still-damp skin. The 100 ml size is the most practical for the body.",
            "بعد الاستحمام، دلكي زيت الأركان على البشرة وهي رطبة. حجم 100 مل هو الأنسب للجسم.",
          ),
        },
      },
    ],
  },

  budget: {
    id: "budget",
    text: t("Quel budget pour ce cadeau ?", "What’s your budget for this gift?", "ما ميزانية هذه الهدية؟"),
    options: [
      {
        id: "small",
        label: t("Moins de 150 DH", "Under 150 DH", "أقل من 150 درهم"),
        result: {
          products: ["huile-argan-cosmetique-bio", "amlou-beldi", "pate-ghassouline-rose"],
          intro: t("De jolies attentions à moins de 150 DH :", "Lovely gifts under 150 DH:", "هدايا جميلة بأقل من 150 درهم:"),
          tip: t(
            "Associez l’huile d’argan et une pâte ghassouline pour un mini-rituel beauté marocain.",
            "Pair argan oil with a ghassoul paste for a mini Moroccan beauty ritual.",
            "اجمعي زيت الأركان ومعجون الغاسول لطقس جمال مغربي صغير.",
          ),
        },
      },
      {
        id: "mid",
        label: t("150 à 300 DH", "150 to 300 DH", "من 150 إلى 300 درهم"),
        result: {
          products: ["serum-anti-rides-rose", "creme-visage-rose", "huile-argan-cosmetique-bio"],
          intro: t("Des cadeaux qui font plaisir :", "Gifts that always please:", "هدايا تُسعد دائمًا:"),
          tip: t(
            "Le duo crème + sérum à la rose est un cadeau très apprécié. À partir de 300 DH, la livraison est offerte.",
            "The rose cream + serum duo is a much-loved gift. From 300 DH, delivery is free.",
            "ثنائي كريم وسيروم الورد هدية محبوبة جدًا. ابتداءً من 300 درهم، التوصيل مجاني.",
          ),
        },
      },
      {
        id: "big",
        label: t("Plus de 300 DH", "Over 300 DH", "أكثر من 300 درهم"),
        result: {
          products: ["huile-pepins-figue-de-barbarie-bio", "serum-anti-age-argan-figue-vitamine-e", "huile-argan-cosmetique-bio"],
          intro: t("Nos soins les plus précieux, pour un cadeau d’exception :", "Our most precious care, for an exceptional gift:", "أثمن منتجاتنا لهدية استثنائية:"),
          tip: t(
            "L’huile de pépins de figue de barbarie est notre soin le plus rare. Et la livraison est offerte dès 300 DH.",
            "Prickly pear seed oil is our rarest treatment. And delivery is free from 300 DH.",
            "زيت بذور التين الشوكي هو أندر منتجاتنا. والتوصيل مجاني ابتداءً من 300 درهم.",
          ),
        },
      },
    ],
  },
};
