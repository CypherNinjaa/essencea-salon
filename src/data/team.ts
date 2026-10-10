/**
 * Real team and leadership data for Essencea Unisex Salon.
 * Owners & Founders: Aditya Agarwal & Dev Jyoti.
 * Salon Specialists: Arpit (Operations Head), 3 Ladies (Kavya, Krity, Nidhi), 2 Gentlemen (Rohit, Udit).
 */
export type Owner = {
  name: string;
  position: string;
  description: string;
  phone?: string;
  phoneHref?: string;
  instagram?: string;
};

export const owners: Owner[] = [
  {
    name: "Aditya Agarwal",
    position: "Founder & Owner",
    description: "Co-founder leading strategic growth and bringing world-class salon luxury, modern infrastructure, and customer excellence to Patna.",
    phone: "+91 99340 00003",
    phoneHref: "tel:+919934000003",
  },
  {
    name: "Dev Jyoti",
    position: "Founder & Owner",
    description: "Co-founder leading brand vision, salon aesthetics, premium client satisfaction, and innovative styling standards at Essencea.",
    phone: "+91 99340 00003",
    phoneHref: "tel:+919934000003",
    instagram: "https://www.instagram.com/devjyoti_vip",
  },
];

export type TeamMember = {
  name: string;
  position: string;
  image: string;
  description?: string;
  instagram?: string;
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
