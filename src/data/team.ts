export interface TeamMember {
  id: string;
  name: string;
  role: string;
  image: string;
}

export const team: TeamMember[] = [
  {
    id: "tm1",
    name: "Neha Gupta",
    role: "Senior Hair Stylist",
    image:
      "https://cdn.prod.website-files.com/673b32698a2959171dee6dfe/674571d92268108f6ef066f9_team-image-01.avif",
  },
  {
    id: "tm2",
    name: "Arjun Mehta",
    role: "Men's Grooming Expert",
    image:
      "https://cdn.prod.website-files.com/673b32698a2959171dee6dfe/67457205376a661af527f5c8_team-image-02.avif",
  },
  {
    id: "tm3",
    name: "Riya Patel",
    role: "Bridal Makeup Artist",
    image:
      "https://cdn.prod.website-files.com/673b32698a2959171dee6dfe/6745722973dd01e744647889_team-image-03.avif",
  },
  {
    id: "tm4",
    name: "Sahil Khan",
    role: "Skin & Spa Specialist",
    image:
      "https://cdn.prod.website-files.com/673b32698a2959171dee6dfe/6745727cae6feead9e89fd37_team-image-04.avif",
  },
];
