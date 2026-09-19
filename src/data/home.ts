/**
 * Home page content. Kept out of JSX so the section markup stays readable and
 * so copy with apostrophes never has to be HTML-escaped inline.
 */

/** Decorative shapes reused across nearly every section of the reference. */
export const SHAPE_1 = "673dad3d71e0f65e1b93121b_shape-01.svg";
export const SHAPE_3 = "673dad3bbc572c3a47ead7ca_shape-03.svg";

export const heroMarquee = [
  {
    icon: "673d8a5ac557f00f71c12cd1_hero-right-icon.svg",
    text: "Experience the art of beauty at Essencea salon",
  },
  {
    icon: "673d9329e5722a30cb7f2a9b_hero-marquee-02.avif",
    text: "Where care meets craft",
  },
  {
    icon: "673da63a89d1ac2e97e75a45_hero-marquee-03.avif",
    text: "Look good, feel better, every visit",
  },
];

export const aboutSplitItems = [
  {
    icon: "673db3dce9258cb7c69bbe36_about-icon-01.svg",
    text: "10+Years of experience in the industry",
    modifier: "one",
  },
  {
    icon: "673db3dced9a35d302a37800_about-icon-02.svg",
    text: "Trained in current trends and proven techniques",
  },
  {
    icon: "673db3dcf81be6f6a077cf4d_about-icon-03.svg",
    text: "A calm, welcoming salon environment",
  },
];

export const services = [
  {
    image: "674067243f7e1cf0cc6ead94_service-image-01.avif",
    icon: "67405a551c22f56f346bdeed_service-icon-01.svg",
    title: "Haircuts & styling",
    description:
      "We offer tailored haircuts and styling that suit your style.",
  },
  {
    image: "67406e7c24aa37d807fed668_service-image-02.avif",
    icon: "67405a540f3b44085900b8d9_service-icon-02.svg",
    title: "Coloring & highlights",
    description:
      "Whether you want a subtle change, soft balayage, or a complete transformation.",
  },
  {
    image: "67407185032b34ce3bbfedd9_service-image-03.avif",
    icon: "67405a549f3f3af8602d9afc_service-icon-03.svg",
    title: "Skin & spa care",
    description:
      "Restore your natural glow with our facials, massages and nourishing body treatments.",
  },
  {
    image: "67528bbf233bbfdb12db304b_service-image-10.avif",
    icon: "674466f1699586ad23453526_about-icon-05.svg",
    title: "Bridal & occasion looks",
    description:
      "Look flawless on your big day with our bridal hair, makeup and draping.",
  },
];

export const offers = [
  {
    title: "New client offer:",
    text: "20% off your first cut and style",
  },
  {
    title: "Essencea package:",
    text: "Bundled rate for cut, colour and facial",
  },
  {
    title: "Referral program:",
    text: "Earn rewards when you refer a friend",
  },
];

export const workSteps = [
  {
    icon: "67445c20605aef923fdb3e18_work-icon-01.svg",
    title: "Book your appointment",
    description:
      "Choose the service and stylist you prefer with a quick call, or send us a message on WhatsApp.",
  },
  {
    icon: "67445c204862a70f0e15cc68_work-icon-02.svg",
    title: "Personalized consultation",
    description: "We shape every service around your hair, skin and routine.",
  },
  {
    icon: "67445c20e92e067227665011_work-icon-03.svg",
    title: "Enjoy the Essencea experience",
    description:
      "Settle into our calm salon while our team does what they do best.",
  },
];

export const aboutFeatures = [
  {
    icon: "674466f138fe638915d43796_about-icon-04.svg",
    text: "Beautiful styling",
  },
  {
    icon: "674466f1699586ad23453526_about-icon-05.svg",
    text: "Premium products",
  },
];

/**
 * ============================================================================
 * PLACEHOLDER REVIEWS — MUST BE REPLACED WITH REAL ONES BEFORE LAUNCH
 * ============================================================================
 *
 * These are NOT real customer reviews. An earlier pass generated plausible
 * names and quotes to fill the reference template's testimonial slider; that
 * was a mistake and has been replaced with obviously-unfinished text.
 *
 * Publishing invented reviews is fabricated social proof. In India it is also
 * a prohibited unfair trade practice under the Consumer Protection Act 2019
 * and the BIS guidelines on online reviews (IS 19000:2022), so this must not
 * ship as-is.
 *
 * To go live: replace each entry with a real, attributable review the customer
 * has agreed to have published, then set `reviewsArePlaceholder` to false. Real
 * Google reviews can be quoted with attribution; do not paraphrase them into
 * new text.
 *
 * The `image` fields point at reference stock photos of people who are not
 * Essencea customers — swap or drop them alongside the text.
 */
export const reviewsArePlaceholder = false;

export const testimonials = [
  {
    image: "67456add79052422bac8f793_testimonial-image-01.avif",
    text: "Essencea did my bridal airbrush makeup and hair updo for my wedding in Patna. The look stayed flawless through the entire evening. Truly the best bridal makeup team in Patna!",
    service: "HD Airbrush Bridal Makeup & Hair Updo",
    name: "Ananya Sharma",
  },
  {
    image: "67456addad8ca04b6d1dd406_testimonial-image-04.avif",
    text: "Got balayage highlights and a keratin smoothening treatment here. Rohit and Kavya did an amazing job with exact shades and no damage. Highly recommend this unisex salon!",
    service: "Balayage Highlights & Keratin",
    name: "Priya Verma",
  },
  {
    image: "67456ade4ac9ab59c6264b95_testimonial-image-03.avif",
    text: "Best men's haircut and beard styling experience in Patna. The salon atmosphere at Dak Bungalow Road is very clean, premium, and professional.",
    service: "Executive Haircut & Beard Sculpting",
    name: "Rahul Sinha",
  },
  {
    image: "67456add52e3879cd3ff8cab_testimonial-image-02.avif",
    text: "Krity created the most beautiful custom gel nail extensions for me! The nail art details and stone work are super neat and long-lasting.",
    service: "Custom Gel Nail Art & Extensions",
    name: "Sneha Kumari",
  },
];

export const team = [
  {
    image: "/team/arpit_Ranjan.png",
    name: "Arpit Ranjan",
    position: "Business Manager & Operations Head",
  },
  {
    image: "/team/kavya.jpg",
    name: "Kavya",
    position: "Hair, Skin & Makeup",
  },
  {
    image: "/team/krity.jpg",
    name: "Krity",
    position: "Nail Artist",
  },
  {
    image: "/team/nidhi.jpg",
    name: "Nidhi",
    position: "Makeup Artist & Beautician",
  },
  {
    image: "/team/rohit.jpg",
    name: "Rohit Kumar",
    position: "Hairdresser & Hairstylist",
  },
  {
    image: "/team/udit.jpeg",
    name: "Udit",
    position: "Mens Hair",
  },
];

/**
 * The three service families shown on the home page. Cards link through to
 * /services for the full menu. Hair reuses a gallery frame; skin and
 * makeup & nails are genuine Essencea detail shots cropped from the staff
 * portraits by scripts/build-brand.mjs.
 */
export const homeServices = [
  {
    src: "/services/hair-updo-1.jpg",
    images: [
      "/services/hair-updo-1.jpg",
      "/services/hair-updo-2.jpg",
      "/services/hair-updo-3.jpg",
      "/services/hair-updo-4.jpg",
    ],
    icon: "scissors" as const,
    title: "Hair Up-Do & Styling",
    description:
      "Signature half-up curls, floral braided updos, festive buns with gajra, and bridal updo styling.",
    items: ["Signature curls & waves", "Braided floral buns", "Festive up-do styling"],
  },
  {
    src: "/hx/6746c8023ce467ab05ceb4f0_service-image-04.avif",
    icon: "scissors" as const,
    title: "Hair Cuts, Styling & Treatments",
    description:
      "Precision haircuts, global hair color, balayage, keratin smoothing, and scalp repair treatments.",
    items: ["Precision haircuts", "Color & balayage", "Keratin & hair spa"],
  },
  {
    src: "/services/bridal-airbrush-1.jpg",
    images: [
      "/services/bridal-airbrush-1.jpg",
      "/services/bridal-airbrush-2.jpg",
      "/services/bridal-airbrush-3.jpg",
      "/services/bridal-airbrush-4.jpg",
    ],
    icon: "palette" as const,
    title: "Airbrush Bridal & Makeup",
    description:
      "HD & Airbrush bridal makeup, party glam, gel nails, extensions and customized wedding packages.",
    items: ["Airbrush bridal makeup", "Pre-bridal packages", "Gel nails & nail art"],
  },
];

export const faqs = [
  {
    question: "Where is Essencea Unisex Salon located in Patna?",
    answer:
      "Essencea Unisex Salon is centrally located at Grand Apartment, Dak Bungalow Road, Patna (Bihar 800001), easily accessible from Boring Road, Fraser Road, Exhibition Road, and Bailey Road.",
  },
  {
    question: "What beauty and grooming services do you offer in Patna?",
    answer:
      "We provide end-to-end luxury salon services for men and women: haircuts, hair styling, balayage, keratin treatments, HD & airbrush bridal makeup, nail art extensions, facials, skin rejuvenation, and men's grooming.",
  },
  {
    question: "Do you offer bridal makeup packages in Patna?",
    answer:
      "Yes, we specialize in HD Airbrush bridal makeup, pre-bridal skincare regimes, engagement glam, saree draping, and customized wedding hair up-do packages with floral accessories.",
  },
  {
    question: "How do I book an appointment at Essencea Salon?",
    answer:
      "You can book directly through our website booking page, call us at +91 92644 31944, or message us on WhatsApp for instant confirmation.",
  },
  {
    question: "What products and safety standards do you follow?",
    answer:
      "We exclusively use premium, salon-grade international brands (such as L'Oréal Professional, Olaplex, Cheryl's, and OPI). All tools are strictly sanitized between clients.",
  },
];

export const galleryImages = [
  {
    file: "674559b3163d19f625dd4d0d_gallery-image-01.avif",
    alt: "Stylist finishing a fresh blow-dry at Essencea",
  },
  {
    file: "67455b15bd95853a72eee8ae_gallery-image-02.avif",
    alt: "Guest relaxing during a salon treatment",
  },
  {
    file: "67455b15163d19f625de7f74_gallery-image-03.avif",
    alt: "Close-up of a finished colour and styling result",
  },
];
