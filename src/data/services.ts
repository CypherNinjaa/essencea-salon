/**
 * Service categories shown on /services.
 *
 * The reference (`.ref/services.outline.txt`) lays out exactly six
 * `.service-bg-item` cards in a `.grid-service-two` (3 columns x 2 rows), so
 * the card count is fixed at six to keep that layout intact. Essencea's eight
 * Roadmap categories are folded into those six slots — Bridal and Makeup share
 * a card, as do Nail Art & Care and Waxing & Threading.
 *
 * `image` values are the reference asset filenames already present in
 * `public/hx/`; pass them through `hx()` at render time.
 */
export type ServiceCategory = {
  /** Card heading. */
  title: string;
  /** One-line summary; kept to the reference's length so cards stay even. */
  description: string;
  /** Filename inside `public/hx/`. */
  image: string;
};

export const serviceCategories: ServiceCategory[] = [
  {
    title: "Hair",
    description:
      "We offer tailored haircuts, colour and styling that suit your look.",
    image: "6746c8023ce467ab05ceb4f0_service-image-04.avif",
  },
  {
    title: "Skin",
    description:
      "Refresh your complexion with expert facials, clean-ups, and advanced skin care.",
    image: "6746c8012db1606ad0a6afbb_service-image-05.avif",
  },
  {
    title: "Spa",
    description:
      "Unwind with our restorative spa rituals, body massages, and therapies designed to relax and renew.",
    image: "6746c802ee31ac88eaaf76dc_service-image-06.avif",
  },
  {
    title: "Bridal & makeup",
    description:
      "Look flawless on your special day with our bridal and party makeup services.",
    image: "6746c8010ab6554538eb10ae_service-image-07.avif",
  },
  {
    title: "Men’s grooming",
    description:
      "Sharp cuts, beard sculpting, and grooming tailored to every occasion.",
    image: "6749a70eed852d8a2b771dad_service-image-08.avif",
  },
  {
    title: "Nails & waxing",
    description:
      "Elevate your look with nail art, manicures, pedicures, waxing, and precision threading.",
    image: "6749a70f6dd4cc6935f633f0_service-image-09.avif",
  },
];
