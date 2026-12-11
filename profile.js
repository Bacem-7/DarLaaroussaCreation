/* ============================================================
   ✏️  MODIFIER UNIQUEMENT CE FICHIER
   ============================================================
   • Pour un texte en 3 langues, utilisez l'objet : { fr:"", en:"", ar:"" }
   • Pour un texte simple (nom, numéro, lien), laissez une chaîne.
   • Valeur vide ("") = le bouton/section disparaît.
   ============================================================ */

const PROFILE = {

  /* ===== LANGUE & THÈME PAR DÉFAUT ===== */
  defaultLang:  "fr",      // "fr" | "en" | "ar"
  defaultTheme: "dark",    // "dark" | "light"

  /* ===== IDENTITÉ ===== */
  nom: "Création Dar Laaroussa",

  accroche: {
    fr: "L'élégance de votre grand jour",
    en: "The elegance of your big day",
    ar: "أناقة يومك الكبير"
  },

  metier: {
    fr: "Création & mode · Mariage",
    en: "Fashion design · Wedding",
    ar: "تصميم و موضة · أعراس"
  },

  bio: {
    fr: "Des créations raffinées pour sublimer vos plus beaux moments. Contactez-nous pour une commande ou un rendez-vous.",
    en: "Refined creations to sublimate your most beautiful moments. Contact us for an order or an appointment.",
    ar: "تصاميم راقية لتجميل أجمل لحظاتك. تواصل معنا لطلبية أو موعد."
  },

  /* ===== PHOTO DE PROFIL ===== */
  photo: "logo.jpg",

  /* ===== CONTACT ===== */
  telephone: "+21696361256",
  whatsapp:  "21696361256",       // chiffres seulement, sans + ni espaces
  message: {
    fr: "Bonjour, je voudrais plus d'informations sur vos créations.",
    en: "Hello, I'd like more information about your creations.",
    ar: "السلام، نحب نعرف اكثر على تصاميمكم."
  },

  /* ===== RÉSEAUX SOCIAUX ===== */
  instagram: "https://instagram.com/creation_dar_laaroussa",
  facebook:  "https://www.facebook.com/share/1AGS6kbTuS/",
  tiktok:    "https://www.tiktok.com/@boutique.el.yassm?_r=1&_t=ZS-9C8nSITEvps",

  /* ===== ADRESSE & HORAIRES ===== */
  adresse: {
    fr: "Djerba, Tunisie",
    en: "Djerba, Tunisia",
    ar: "جربة، تونس"
  },
  horaires: {
    fr: "Lun – Sam · 9h – 18h",
    en: "Mon – Sat · 9am – 6pm",
    ar: "الإثنين – السبت · 9ص – 6م"
  },

  /* ===== GALERIE : ROBES / CAFTANS ===== */
  creations: [
    "photos/creation-1.jpg",
    "photos/creation-2.jpg",
    "photos/creation-3.jpg",
    "photos/creation-4.jpg",
    "photos/creation-5.jpg",
    "photos/creation-6.jpg"
  ],

  /* ===== GALERIE : BOUTIQUE (logo, façade, intérieur) ===== */
  maison: [
    "photos/maison-1.jpg",
    "photos/maison-2.jpg",
    "photos/maison-3.jpg",
    "photos/maison-4.jpg"
  ]

};
