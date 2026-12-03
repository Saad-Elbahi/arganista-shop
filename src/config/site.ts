// Store settings — edit these before going live.
export const site = {
  /**
   * Maintenance mode: visitors see "coming soon" (/maintenance/[lang]);
   * anyone signed in to /admin keeps seeing the real shop. Set to false to open the shop.
   */
  maintenance: true,
  name: "Arganista",
  // WhatsApp number that receives orders, international format without "+" (same as the shop phone 07 19 30 81 44).
  whatsapp: "212719308144",
  email: "contact@arganista.ma",
  instagram: "https://www.instagram.com/arganistacosmetics/",
  facebook: "https://facebook.com/",
  // Boutique (Google Maps: "Arganista Cosmetics Ourika")
  address: "Village Aghbalou, Setti Fadma, Ourika — Marrakech 42450",
  boutique: {
    name: "Arganista", // name shown on the site
    nameAr: "أركانيستا",
    mapsName: "Arganista Cosmetics Ourika", // name on Google Maps
    lat: 31.3061463,
    lng: -7.7335015,
    mapsUrl: "https://maps.app.goo.gl/c92YW1hQeqmrP4Mp8",
    // from the Google Maps listing
    phone: "0719308144",
    phoneDisplay: "07 19 30 81 44",
    opens: "08:00",
    closes: "18:00",
    plusCode: "8748+FH Taljerft",
    // "write a review" link from Google Business Profile
    reviewUrl: "https://g.page/r/CVRMOrOG2FSEEBM/review",
    googleRating: 5.0,
    googleReviews: 6,
    photos: ["facade", "interieur", "etageres", "alveoles", "bocaux", "presentoir"].map((n) => `/images/boutique/${n}.jpg`),
  },
  currency: "DH",
  shippingFee: 35,
  freeShippingFrom: 300,
};

export const cities = [
  "Casablanca", "Rabat", "Marrakech", "Agadir", "Tanger", "Fès", "Meknès", "Oujda",
  "Kénitra", "Tétouan", "Salé", "Témara", "Mohammedia", "El Jadida", "Essaouira",
  "Taroudant", "Tiznit", "Ouarzazate", "Laâyoune", "Dakhla", "Béni Mellal", "Nador",
];
