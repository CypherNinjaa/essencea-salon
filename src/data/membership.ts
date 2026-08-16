/**
 * Essencea Unisex Salon Membership Plans.
 * Offers structured packages for regular hair, skin, spa, and beauty care.
 */

export type MembershipTier = {
  slug: string;
  name: string;
  price: string;
  cadence: string;
  summary: string;
  benefits: readonly string[];
  featured?: boolean;
};

export const isPlaceholder = false;

export const membershipTiers: readonly MembershipTier[] = [
  {
    slug: "silver-glow",
    name: "Silver Glow Pass",
    price: "₹1,499",
    cadence: "per month",
    summary: "Ideal for monthly maintenance haircuts, basic skin cleanups, and everyday styling.",
    benefits: [
      "2 Premium Haircuts & Blow-dry per month",
      "1 Herbal Face Cleanup or Hair Spa per month",
      "10% discount on all additional beauty services",
      "Priority WhatsApp booking slot reservation",
    ],
  },
  {
    slug: "gold-luxury",
    name: "Gold Luxury Pass",
    price: "₹2,999",
    cadence: "per month",
    summary: "Our most popular package for total hair, skin rejuvenation, and pampering.",
    benefits: [
      "Unlimited Haircuts & Beard/Blow-dry styling",
      "1 Advanced Facial (Gold/De-tan) per month",
      "1 Deluxe Hair Spa or Keratin Touch-up per month",
      "15% discount on all chemical & bridal services",
      "Complimentary beverage & priority weekend slots",
    ],
    featured: true,
  },
  {
    slug: "platinum-vip",
    name: "Platinum VIP Club",
    price: "₹5,499",
    cadence: "per month",
    summary: "Exclusive all-inclusive beauty care pass for head-to-toe luxury.",
    benefits: [
      "Unlimited Hair styling, cuts, and blow-dries for member + 1 guest",
      "2 Luxury Facials or Body Spa sessions per month",
      "2 Gel Nail Art or Pedicure/Manicure sessions per month",
      "20% discount on all Party & Bridal Makeup packages",
      "Dedicated senior stylist assignment & instant booking",
    ],
  },
] as const;
