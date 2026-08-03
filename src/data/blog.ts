export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  category: string;
  image: string;
  date: string;
  author: string;
  readTime: string;
}

export const blogPosts: BlogPost[] = [
  {
    id: "bp1",
    title: "10 Hair Care Tips for the Humid Indian Summer",
    slug: "hair-care-tips-summer",
    excerpt:
      "Beat the humidity with these expert-approved hair care tips that will keep your locks looking salon-fresh all summer long.",
    category: "Hair Care",
    image:
      "https://cdn.prod.website-files.com/673b32698a2959171dee6dfe/6752b2c06a61b9cfc61e7610_blog-image-01.avif",
    date: "July 28, 2026",
    author: "Essencea Team",
    readTime: "5 min read",
  },
  {
    id: "bp2",
    title: "The Ultimate Guide to Pre-Bridal Skincare",
    slug: "pre-bridal-skincare-guide",
    excerpt:
      "Start your bridal prep months early with this comprehensive skincare routine that guarantees glowing skin on your big day.",
    category: "Bridal",
    image:
      "https://cdn.prod.website-files.com/673b32698a2959171dee6dfe/6752b2fb52dc97b22804e47b_blog-image-02.avif",
    date: "July 20, 2026",
    author: "Essencea Team",
    readTime: "7 min read",
  },
  {
    id: "bp3",
    title: "Men's Grooming Essentials: Beyond the Basic Haircut",
    slug: "mens-grooming-essentials",
    excerpt:
      "From beard care to skincare, discover the grooming essentials every modern man needs in his routine.",
    category: "Grooming",
    image:
      "https://cdn.prod.website-files.com/673b32698a2959171dee6dfe/6752b3c96a61b9cfc61f12f3_blog-image-03.avif",
    date: "July 15, 2026",
    author: "Essencea Team",
    readTime: "4 min read",
  },
];

export const galleryImages = [
  {
    id: "g1",
    url: "https://cdn.prod.website-files.com/673b32698a2959171dee6dfc/674559b3163d19f625dd4d0d_gallery-image-01.avif",
    category: "Hair",
    caption: "Precision layered haircut",
  },
  {
    id: "g2",
    url: "https://cdn.prod.website-files.com/673b32698a2959171dee6dfc/67455b15bd95853a72eee8ae_gallery-image-02.avif",
    category: "Hair",
    caption: "Balayage highlights",
  },
  {
    id: "g3",
    url: "https://cdn.prod.website-files.com/673b32698a2959171dee6dfc/67455b15163d19f625de7f74_gallery-image-03.avif",
    category: "Skin",
    caption: "Luxury facial treatment",
  },
  {
    id: "g4",
    url: "https://cdn.prod.website-files.com/673b32698a2959171dee6dfc/674067243f7e1cf0cc6ead94_service-image-01.avif",
    category: "Hair",
    caption: "Expert styling session",
  },
  {
    id: "g5",
    url: "https://cdn.prod.website-files.com/673b32698a2959171dee6dfc/67406e7c24aa37d807fed668_service-image-02.avif",
    category: "Skin",
    caption: "Rejuvenating skin treatment",
  },
  {
    id: "g6",
    url: "https://cdn.prod.website-files.com/673b32698a2959171dee6dfc/67407185032b34ce3bbfedd9_service-image-03.avif",
    category: "Spa",
    caption: "Relaxing spa therapy",
  },
  {
    id: "g7",
    url: "https://cdn.prod.website-files.com/673b32698a2959171dee6dfc/6746c8023ce467ab05ceb4f0_service-image-04.avif",
    category: "Hair",
    caption: "Modern men's cut",
  },
  {
    id: "g8",
    url: "https://cdn.prod.website-files.com/673b32698a2959171dee6dfc/6746c8012db1606ad0a6afbb_service-image-05.avif",
    category: "Hair",
    caption: "Vibrant hair coloring",
  },
  {
    id: "g9",
    url: "https://cdn.prod.website-files.com/673b32698a2959171dee6dfc/67528bbf233bbfdb12db304b_service-image-10.avif",
    category: "Bridal",
    caption: "Bridal styling perfection",
  },
  {
    id: "g10",
    url: "https://cdn.prod.website-files.com/673b32698a2959171dee6dfc/6746c8010ab6554538eb10ae_service-image-07.avif",
    category: "Makeup",
    caption: "Glamorous party makeup",
  },
  {
    id: "g11",
    url: "https://cdn.prod.website-files.com/673b32698a2959171dee6dfc/6749a70eed852d8a2b771dad_service-image-08.avif",
    category: "Hair",
    caption: "Professional hair styling",
  },
  {
    id: "g12",
    url: "https://cdn.prod.website-files.com/673b32698a2959171dee6dfc/6749a70f6dd4cc6935f633f0_service-image-09.avif",
    category: "Nails",
    caption: "Nail art & care",
  },
];
