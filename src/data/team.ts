/**
 * Real team data provided by the client for Essencea Unisex Salon.
 * Ordered: 1. Arpit (Operations Head), 2-4. 3 Ladies (Kavya, Krity, Nidhi), 5-6. 2 Gentlemen (Rohit, Udit).
 * Used globally across Home, About, and any team components.
 */
export type TeamMember = {
  name: string;
  position: string;
  image: string;
  description?: string;
};

export const teamMembers: TeamMember[] = [
  {
    name: "Arpit Ranjan",
    position: "Business Manager & Operations Head",
    image: "/team/arpit_Ranjan.png",
    description: "Overseeing salon operations, client experience, team management, and business growth at Essencea Patna.",
  },
  {
    name: "Kavya",
    position: "Hair, Skin & Makeup",
    image: "/team/kavya.jpg",
    description: "Specialist in bridal makeover, skin rejuvenation facials, and creative hairstyling.",
  },
  {
    name: "Krity",
    position: "Nail Artist",
    image: "/team/krity.jpg",
    description: "Master nail technician specializing in nail extensions, gel art, and luxury pedicure rituals.",
  },
  {
    name: "Nidhi",
    position: "Makeup Artist & Beautician",
    image: "/team/nidhi.jpg",
    description: "Experienced beauty specialist focusing on event makeup, skincare cleanups, and threading.",
  },
  {
    name: "Rohit Kumar",
    position: "Hairdresser & Hairstylist",
    image: "/team/rohit.jpg",
    description: "Expert in precision haircuts, global coloring, balayage, and hair transformation treatments.",
  },
  {
    name: "Udit",
    position: "Mens Hair",
    image: "/team/udit.jpeg",
    description: "Expert in modern men's haircuts, beard sculpting, fades, hair treatments, and men's grooming.",
  },
];
