/**
 * Real team data provided by the client for Essencea Unisex Salon.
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
    name: "Rohit Kumar",
    position: "Hairdresser & Hairstylist",
    image: "/team/rohit.jpg",
    description: "Expert in precision haircuts, global coloring, balayage, and hair transformation treatments.",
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
];
