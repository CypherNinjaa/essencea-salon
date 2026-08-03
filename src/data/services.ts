export interface Service {
  id: string;
  name: string;
  description: string;
  price: string;
  duration: string;
  image: string;
}

export interface ServiceCategory {
  id: string;
  name: string;
  slug: string;
  description: string;
  icon: string; // Lucide icon name
  image: string;
  services: Service[];
}

export const serviceCategories: ServiceCategory[] = [
  {
    id: "hair",
    name: "Hair",
    slug: "hair",
    description:
      "Expert haircuts, coloring, treatments, and styling for every personality.",
    icon: "Scissors",
    image:
      "https://cdn.prod.website-files.com/673b32698a2959171dee6dfc/674067243f7e1cf0cc6ead94_service-image-01.avif",
    services: [
      {
        id: "hair-cut-men",
        name: "Men's Haircut",
        description: "Precision cut tailored to your face shape and style.",
        price: "₹300",
        duration: "30 min",
        image:
          "https://cdn.prod.website-files.com/673b32698a2959171dee6dfc/6746c8023ce467ab05ceb4f0_service-image-04.avif",
      },
      {
        id: "hair-cut-women",
        name: "Women's Haircut",
        description: "Expert styling from trim to complete transformation.",
        price: "₹500",
        duration: "45 min",
        image:
          "https://cdn.prod.website-files.com/673b32698a2959171dee6dfc/674067243f7e1cf0cc6ead94_service-image-01.avif",
      },
      {
        id: "hair-color",
        name: "Hair Coloring",
        description:
          "Full color, highlights, balayage, or ombre — your choice.",
        price: "₹1,500",
        duration: "90 min",
        image:
          "https://cdn.prod.website-files.com/673b32698a2959171dee6dfc/6746c8012db1606ad0a6afbb_service-image-05.avif",
      },
      {
        id: "keratin",
        name: "Keratin Treatment",
        description:
          "Smooth, frizz-free, shiny hair that lasts for months.",
        price: "₹3,500",
        duration: "120 min",
        image:
          "https://cdn.prod.website-files.com/673b32698a2959171dee6dfc/6746c802ee31ac88eaaf76dc_service-image-06.avif",
      },
      {
        id: "hair-spa",
        name: "Hair Spa",
        description:
          "Deep conditioning treatment to revive damaged hair.",
        price: "₹800",
        duration: "60 min",
        image:
          "https://cdn.prod.website-files.com/673b32698a2959171dee6dfc/67407185032b34ce3bbfedd9_service-image-03.avif",
      },
      {
        id: "hair-styling",
        name: "Hair Styling",
        description:
          "Blowdry, straightening, curling, or updos for any occasion.",
        price: "₹600",
        duration: "45 min",
        image:
          "https://cdn.prod.website-files.com/673b32698a2959171dee6dfc/6749a70eed852d8a2b771dad_service-image-08.avif",
      },
    ],
  },
  {
    id: "skin",
    name: "Skin",
    slug: "skin",
    description:
      "Rejuvenate your skin with facials, cleanups, and advanced treatments.",
    icon: "Sparkles",
    image:
      "https://cdn.prod.website-files.com/673b32698a2959171dee6dfc/67406e7c24aa37d807fed668_service-image-02.avif",
    services: [
      {
        id: "facial-basic",
        name: "Classic Facial",
        description:
          "Deep cleansing facial for refreshed, glowing skin.",
        price: "₹600",
        duration: "45 min",
        image:
          "https://cdn.prod.website-files.com/673b32698a2959171dee6dfc/67406e7c24aa37d807fed668_service-image-02.avif",
      },
      {
        id: "facial-gold",
        name: "Gold Facial",
        description:
          "Premium gold-infused facial for radiant, youthful skin.",
        price: "₹1,200",
        duration: "60 min",
        image:
          "https://cdn.prod.website-files.com/673b32698a2959171dee6dfc/67406e7c24aa37d807fed668_service-image-02.avif",
      },
      {
        id: "cleanup",
        name: "Skin Cleanup",
        description: "Quick cleanup to remove impurities and brighten skin.",
        price: "₹400",
        duration: "30 min",
        image:
          "https://cdn.prod.website-files.com/673b32698a2959171dee6dfc/67406e7c24aa37d807fed668_service-image-02.avif",
      },
      {
        id: "detan",
        name: "De-Tan Treatment",
        description:
          "Remove sun tan and restore your natural complexion.",
        price: "₹500",
        duration: "40 min",
        image:
          "https://cdn.prod.website-files.com/673b32698a2959171dee6dfc/67406e7c24aa37d807fed668_service-image-02.avif",
      },
      {
        id: "bleach",
        name: "Face Bleach",
        description:
          "Lighten facial hair and brighten skin tone instantly.",
        price: "₹350",
        duration: "25 min",
        image:
          "https://cdn.prod.website-files.com/673b32698a2959171dee6dfc/67406e7c24aa37d807fed668_service-image-02.avif",
      },
    ],
  },
  {
    id: "spa",
    name: "Spa",
    slug: "spa",
    description:
      "Relax and rejuvenate with our luxurious spa and massage therapies.",
    icon: "Flower2",
    image:
      "https://cdn.prod.website-files.com/673b32698a2959171dee6dfc/67407185032b34ce3bbfedd9_service-image-03.avif",
    services: [
      {
        id: "body-massage",
        name: "Full Body Massage",
        description:
          "Relaxing full-body massage to relieve stress and tension.",
        price: "₹1,500",
        duration: "60 min",
        image:
          "https://cdn.prod.website-files.com/673b32698a2959171dee6dfc/67407185032b34ce3bbfedd9_service-image-03.avif",
      },
      {
        id: "head-massage",
        name: "Head & Shoulder Massage",
        description: "Targeted massage for headache relief and relaxation.",
        price: "₹500",
        duration: "30 min",
        image:
          "https://cdn.prod.website-files.com/673b32698a2959171dee6dfc/67407185032b34ce3bbfedd9_service-image-03.avif",
      },
      {
        id: "aroma-therapy",
        name: "Aromatherapy",
        description:
          "Essential oil-infused massage for mind and body harmony.",
        price: "₹2,000",
        duration: "75 min",
        image:
          "https://cdn.prod.website-files.com/673b32698a2959171dee6dfc/67407185032b34ce3bbfedd9_service-image-03.avif",
      },
    ],
  },
  {
    id: "bridal",
    name: "Bridal",
    slug: "bridal",
    description:
      "Look flawless on your special day with our complete bridal packages.",
    icon: "Crown",
    image:
      "https://cdn.prod.website-files.com/673b32698a2959171dee6dfc/67528bbf233bbfdb12db304b_service-image-10.avif",
    services: [
      {
        id: "bridal-makeup",
        name: "Bridal Makeup",
        description:
          "Complete bridal makeup with HD/airbrush finish for your big day.",
        price: "₹15,000",
        duration: "180 min",
        image:
          "https://cdn.prod.website-files.com/673b32698a2959171dee6dfc/67528bbf233bbfdb12db304b_service-image-10.avif",
      },
      {
        id: "pre-bridal",
        name: "Pre-Bridal Package",
        description:
          "Complete skin & hair prep starting weeks before the wedding.",
        price: "₹8,000",
        duration: "Multiple sessions",
        image:
          "https://cdn.prod.website-files.com/673b32698a2959171dee6dfc/67528bbf233bbfdb12db304b_service-image-10.avif",
      },
      {
        id: "engagement-makeup",
        name: "Engagement Makeup",
        description:
          "Stunning makeup look for your engagement ceremony.",
        price: "₹5,000",
        duration: "90 min",
        image:
          "https://cdn.prod.website-files.com/673b32698a2959171dee6dfc/67528bbf233bbfdb12db304b_service-image-10.avif",
      },
    ],
  },
  {
    id: "mens-grooming",
    name: "Men's Grooming",
    slug: "mens-grooming",
    description:
      "Premium grooming services designed exclusively for the modern man.",
    icon: "UserRound",
    image:
      "https://cdn.prod.website-files.com/673b32698a2959171dee6dfc/6746c8023ce467ab05ceb4f0_service-image-04.avif",
    services: [
      {
        id: "beard-trim",
        name: "Beard Trim & Styling",
        description: "Shape and style your beard to perfection.",
        price: "₹200",
        duration: "20 min",
        image:
          "https://cdn.prod.website-files.com/673b32698a2959171dee6dfc/6746c8023ce467ab05ceb4f0_service-image-04.avif",
      },
      {
        id: "clean-shave",
        name: "Clean Shave",
        description: "Classic straight razor shave with hot towel.",
        price: "₹150",
        duration: "20 min",
        image:
          "https://cdn.prod.website-files.com/673b32698a2959171dee6dfc/6746c8023ce467ab05ceb4f0_service-image-04.avif",
      },
      {
        id: "mens-facial",
        name: "Men's Facial",
        description: "Deep cleansing facial designed for men's skin.",
        price: "₹700",
        duration: "40 min",
        image:
          "https://cdn.prod.website-files.com/673b32698a2959171dee6dfc/6746c8023ce467ab05ceb4f0_service-image-04.avif",
      },
    ],
  },
  {
    id: "makeup",
    name: "Makeup",
    slug: "makeup",
    description:
      "Professional makeup for parties, events, and special occasions.",
    icon: "Palette",
    image:
      "https://cdn.prod.website-files.com/673b32698a2959171dee6dfc/6746c8010ab6554538eb10ae_service-image-07.avif",
    services: [
      {
        id: "party-makeup",
        name: "Party Makeup",
        description: "Glamorous party look to make you stand out.",
        price: "₹2,500",
        duration: "60 min",
        image:
          "https://cdn.prod.website-files.com/673b32698a2959171dee6dfc/6746c8010ab6554538eb10ae_service-image-07.avif",
      },
      {
        id: "hd-makeup",
        name: "HD Makeup",
        description: "High-definition makeup that looks flawless in photos.",
        price: "₹3,500",
        duration: "75 min",
        image:
          "https://cdn.prod.website-files.com/673b32698a2959171dee6dfc/6746c8010ab6554538eb10ae_service-image-07.avif",
      },
      {
        id: "airbrush-makeup",
        name: "Airbrush Makeup",
        description:
          "Lightweight, long-lasting airbrush makeup for a natural finish.",
        price: "₹4,000",
        duration: "75 min",
        image:
          "https://cdn.prod.website-files.com/673b32698a2959171dee6dfc/6746c8010ab6554538eb10ae_service-image-07.avif",
      },
    ],
  },
  {
    id: "nails",
    name: "Nail Art & Care",
    slug: "nails",
    description: "Beautiful nails with expert manicure, pedicure, and nail art.",
    icon: "Hand",
    image:
      "https://cdn.prod.website-files.com/673b32698a2959171dee6dfc/6749a70f6dd4cc6935f633f0_service-image-09.avif",
    services: [
      {
        id: "manicure",
        name: "Manicure",
        description: "Classic manicure with nail shaping, cuticle care, and polish.",
        price: "₹400",
        duration: "30 min",
        image:
          "https://cdn.prod.website-files.com/673b32698a2959171dee6dfc/6749a70f6dd4cc6935f633f0_service-image-09.avif",
      },
      {
        id: "pedicure",
        name: "Pedicure",
        description: "Relaxing pedicure with foot soak, scrub, and polish.",
        price: "₹500",
        duration: "40 min",
        image:
          "https://cdn.prod.website-files.com/673b32698a2959171dee6dfc/6749a70f6dd4cc6935f633f0_service-image-09.avif",
      },
      {
        id: "nail-art",
        name: "Nail Art",
        description: "Custom nail art designs from simple to elaborate.",
        price: "₹600",
        duration: "45 min",
        image:
          "https://cdn.prod.website-files.com/673b32698a2959171dee6dfc/6749a70f6dd4cc6935f633f0_service-image-09.avif",
      },
    ],
  },
  {
    id: "waxing",
    name: "Waxing & Threading",
    slug: "waxing",
    description:
      "Smooth, hair-free skin with our gentle waxing and threading services.",
    icon: "Leaf",
    image:
      "https://cdn.prod.website-files.com/673b32698a2959171dee6dfc/67484939dce8dc12e3e9dd7f_about-image-04.avif",
    services: [
      {
        id: "full-body-wax",
        name: "Full Body Waxing",
        description: "Complete body waxing for silky smooth skin.",
        price: "₹1,800",
        duration: "90 min",
        image:
          "https://cdn.prod.website-files.com/673b32698a2959171dee6dfc/67484939dce8dc12e3e9dd7f_about-image-04.avif",
      },
      {
        id: "face-wax",
        name: "Face Waxing",
        description: "Gentle facial waxing for clean, smooth skin.",
        price: "₹200",
        duration: "15 min",
        image:
          "https://cdn.prod.website-files.com/673b32698a2959171dee6dfc/67484939dce8dc12e3e9dd7f_about-image-04.avif",
      },
      {
        id: "threading",
        name: "Eyebrow Threading",
        description: "Precise eyebrow shaping with threading technique.",
        price: "₹50",
        duration: "10 min",
        image:
          "https://cdn.prod.website-files.com/673b32698a2959171dee6dfc/67484939dce8dc12e3e9dd7f_about-image-04.avif",
      },
    ],
  },
];
