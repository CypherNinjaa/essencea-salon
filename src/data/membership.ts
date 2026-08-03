/**
 * ============================================================================
 * PLACEHOLDER CONTENT — MUST BE REPLACED BEFORE LAUNCH
 * ============================================================================
 *
 * Essencea has not supplied membership tier names, prices, or benefits yet.
 * Nothing here is real. The values are written to be obviously unfinished
 * ("Tier one — name TBC", "₹—") precisely so they cannot be mistaken for a
 * real offer if this page is ever shown to a customer before the owner has
 * confirmed the plans.
 *
 * Do NOT replace these with plausible-looking guesses. Prices are a commercial
 * commitment; only the salon owner can supply them.
 *
 * To go live: fill in `name`, `price`, `cadence`, `summary` and `benefits` for
 * each tier from the owner's price list, delete `isPlaceholder`, and remove the
 * notice that MembershipPage renders while that flag is true.
 */

export type MembershipTier = {
  /** Stable key for React and for any future backend join. */
  slug: string;
  name: string;
  /** Rendered as-is, so it carries its own currency symbol. */
  price: string;
  /** e.g. "per month" — the billing period shown under the price. */
  cadence: string;
  summary: string;
  benefits: readonly string[];
  /** Marks the visually-emphasised tier in the reference's pricing layout. */
  featured?: boolean;
};

/** Flip to false only once every tier below holds real, owner-approved content. */
export const isPlaceholder = true;

export const membershipTiers: readonly MembershipTier[] = [
  {
    slug: "tier-one",
    name: "Tier one — name TBC",
    price: "₹—",
    cadence: "billing period to be confirmed",
    summary: "Tier summary pending — awaiting confirmation from the salon.",
    benefits: [
      "Benefit line — to be confirmed",
      "Benefit line — to be confirmed",
      "Benefit line — to be confirmed",
    ],
  },
  {
    slug: "tier-two",
    name: "Tier two — name TBC",
    price: "₹—",
    cadence: "billing period to be confirmed",
    summary: "Tier summary pending — awaiting confirmation from the salon.",
    benefits: [
      "Benefit line — to be confirmed",
      "Benefit line — to be confirmed",
      "Benefit line — to be confirmed",
      "Benefit line — to be confirmed",
    ],
    featured: true,
  },
  {
    slug: "tier-three",
    name: "Tier three — name TBC",
    price: "₹—",
    cadence: "billing period to be confirmed",
    summary: "Tier summary pending — awaiting confirmation from the salon.",
    benefits: [
      "Benefit line — to be confirmed",
      "Benefit line — to be confirmed",
      "Benefit line — to be confirmed",
      "Benefit line — to be confirmed",
    ],
  },
] as const;
