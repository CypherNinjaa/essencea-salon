export interface Testimonial {
  id: string;
  name: string;
  service: string;
  rating: number;
  text: string;
  image: string;
}

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    name: "Priya Sharma",
    service: "Bridal Makeup",
    rating: 5,
    text: "Essencea made my wedding day truly magical. The bridal makeup was flawless and lasted the entire day. The team understood exactly what I wanted and delivered beyond my expectations.",
    image:
      "https://cdn.prod.website-files.com/673b32698a2959171dee6dfe/674571d92268108f6ef066f9_team-image-01.avif",
  },
  {
    id: "t2",
    name: "Rahul Verma",
    service: "Men's Haircut & Styling",
    rating: 5,
    text: "Best salon experience in Patna! The atmosphere is so relaxing, and my stylist really understood my style. I've been coming here for months now and never been disappointed.",
    image:
      "https://cdn.prod.website-files.com/673b32698a2959171dee6dfe/67457205376a661af527f5c8_team-image-02.avif",
  },
  {
    id: "t3",
    name: "Ananya Singh",
    service: "Keratin Treatment",
    rating: 5,
    text: "My hair has never looked this good! The keratin treatment at Essencea completely transformed my frizzy hair into smooth, shiny perfection. Highly recommended!",
    image:
      "https://cdn.prod.website-files.com/673b32698a2959171dee6dfe/6745722973dd01e744647889_team-image-03.avif",
  },
  {
    id: "t4",
    name: "Vikram Kumar",
    service: "Full Body Spa",
    rating: 5,
    text: "The spa experience here is world-class. From the moment you walk in, you feel the luxury. The full body massage was exactly what I needed after a hectic week.",
    image:
      "https://cdn.prod.website-files.com/673b32698a2959171dee6dfe/6745727cae6feead9e89fd37_team-image-04.avif",
  },
];
