/**
 * Service categories and detailed treatment items shown on /services.
 * Single source of truth for Essencea Unisex Salon services.
 */
export type ServiceItem = {
  name: string;
  price?: string;
  popular?: boolean;
};

export type ServiceCategory = {
  slug: string;
  title: string;
  description: string;
  image: string;
  images?: string[];
  items: ServiceItem[];
};

export const serviceCategories: ServiceCategory[] = [
  {
    slug: "hair",
    title: "Hair Cuts, Styling & Treatments",
    description:
      "Precision haircuts, global hair color, balayage, keratin smoothing, and scalp repair treatments.",
    image: "6746c8023ce467ab05ceb4f0_service-image-04.avif",
    items: [
      { name: "Men's & Women's Precision Haircut", popular: true },
      { name: "Global Hair Color & Balayage Highlights", popular: true },
      { name: "Keratin & Smoothening Treatment", popular: true },
      { name: "Deep Nourishing Hair Spa & Scalp Massage" },
      { name: "Blow-Dry & Party Hair Styling" },
    ],
  },
  {
    slug: "hair-updo",
    title: "Hair Up-Do & Special Occasion Styling",
    description:
      "Signature half-up curls, floral braided updos, high buns with gajra, baby's breath hair accessories, and bridal updo styling for weddings and festive celebrations.",
    image: "/services/hair-updo-1.jpg",
    images: [
      "/services/hair-updo-1.jpg",
      "/services/hair-updo-2.jpg",
      "/services/hair-updo-3.jpg",
      "/services/hair-updo-4.jpg",
    ],
    items: [
      { name: "Signature Half-Up Curls & Waves", popular: true },
      { name: "Bridal Braided Updo Bun with Floral Gajra", popular: true },
      { name: "Baby's Breath & Floral Accessory Hair Up-Do", popular: true },
      { name: "Sangeet & Reception Glam Up-Do Styling" },
      { name: "Traditional Indian Bridal Hair Bun & Draping" },
    ],
  },
  {
    slug: "bridal",
    title: "Airbrush Bridal Makeup & Occasion Glam",
    description:
      "HD & Airbrush bridal makeup, pre-bridal skincare rituals, engagement glam, saree draping, and customized bridal packages for your big day.",
    image: "/services/bridal-airbrush-1.jpg",
    images: [
      "/services/bridal-airbrush-1.jpg",
      "/services/bridal-airbrush-2.jpg",
      "/services/bridal-airbrush-3.jpg",
      "/services/bridal-airbrush-4.jpg",
    ],
    items: [
      { name: "HD Airbrush Bridal Makeup Package", popular: true },
      { name: "Pre-Bridal Skincare & Hair Grooming Rituals", popular: true },
      { name: "Engagement & Sangeet Makeup" },
      { name: "Party & Festive Glam Makeup" },
      { name: "Saree & Dupatta Draping" },
    ],
  },
  {
    slug: "nails-waxing",
    title: "Nail Art, Extensions & Pedicure",
    description:
      "Custom gel nail extensions, hand-painted nail art, chrome & stone overlays, spa manicure/pedicure, and full-body waxing.",
    image: "/services/nail-art-1.jpg",
    images: ["/services/nail-art-1.jpg", "/services/nail-art-2.jpg"],
    items: [
      { name: "Gel Nail Extensions & Custom Nail Art", popular: true },
      { name: "Bridal Metallic & Stone Studded Nail Art", popular: true },
      { name: "Spa Manicure & Pedicure with Scrub", popular: true },
      { name: "RICA Liposoluble Body Waxing" },
      { name: "Nail Gel Overlay & Removal" },
    ],
  },
  {
    slug: "skin",
    title: "Skin Rejuvenation & Facials",
    description:
      "Refresh your complexion with skin-first facials, deep clean-ups, organic de-tan, and polishing.",
    image: "6746c8012db1606ad0a6afbb_service-image-05.avif",
    items: [
      { name: "Hydra Glow & Instant Radiance Facial", popular: true },
      { name: "Deep Pore Cleansing & Acne Control" },
      { name: "Fruit & Herbal De-Tan Polishing", popular: true },
      { name: "Anti-Aging Collagen Rejuvenation" },
      { name: "Under-Eye & Skin Brightening Therapy" },
    ],
  },
  // {
  //   slug: "spa",
  //   title: "Relaxing Body Spa & Therapies",
  //   description:
  //     "Unwind with restorative spa massages, aroma oil therapies, and head-to-toe relaxation rituals.",
  //   image: "6746c802ee31ac88eaaf76dc_service-image-06.avif",
  //   items: [
  //     { name: "Full Body Aromatherapy Spa Massage", popular: true },
  //     { name: "Deep Tissue & Muscle Relief Therapy" },
  //     { name: "Relaxing Head, Neck & Shoulder Massage", popular: true },
  //     { name: "Exfoliating Body Polish & Scrub" },
  //     { name: "Foot Reflexology Spa" },
  //   ],
  // },
  {
    slug: "mens-grooming",
    title: "Men's Grooming & Styling",
    description:
      "Sharp cuts, beard sculpting, hot towel shaves, charcoal facials, and executive styling.",
    image: "6749a70eed852d8a2b771dad_service-image-08.avif",
    items: [
      { name: "Executive Haircut & Hair Styling", popular: true },
      { name: "Beard Sculpting, Trimming & Beard Spa", popular: true },
      { name: "Hot Towel Shave & Post-Shave Care" },
      { name: "Men's Charcoal Detox Facial" },
      { name: "Head Massage & Hair Spa for Men" },
    ],
  },
];
