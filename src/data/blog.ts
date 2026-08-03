/**
 * Static stand-in for the reference's Webflow CMS "Blog posts" collection.
 *
 * Six posts, matching the reference's own count and card layout. Titles are
 * held to the reference's length band (~35-52 chars) so `.blog-title` wraps to
 * the same number of lines and card heights stay identical.
 *
 * Detail pages are out of scope, so every card links to /blog. `slug` is kept
 * as the React key and as the eventual detail-page path.
 */
export type BlogPost = {
  slug: string;
  title: string;
  date: string;
  category: string;
  excerpt: string;
  image: string;
};

export const blogPosts: BlogPost[] = [
  {
    slug: "top-hair-trends-to-try-this-season",
    title: "Top hair trends to try this season",
    date: "December 2, 2024",
    category: "Hair",
    excerpt:
      "From soft layers to lived-in colour, here are the looks our stylists are asked for most right now.",
    image: "674d8877cda2bd151abaa674_blog-01.avif",
  },
  {
    slug: "how-to-choose-the-right-hair-colour-for-your-skin-tone",
    title: "How to choose the right hair colour for your skin tone",
    date: "December 2, 2024",
    category: "Colour",
    excerpt:
      "Warm, cool or neutral — a quick guide to reading your undertone before you commit to a shade.",
    image: "674d89051a64e637cbe10aaf_blog-02.avif",
  },
  {
    slug: "5-secrets-to-a-clear-glowing-complexion",
    title: "5 Secrets to a clear, glowing complexion",
    date: "December 2, 2024",
    category: "Skin",
    excerpt:
      "The small habits between facials that keep your skin calm, even and genuinely glowing.",
    image: "674d891e4c5a966cbc90dc92_blog-03.avif",
  },
  {
    slug: "how-to-protect-your-hair-from-seasonal-damage",
    title: "How to protect your hair from seasonal damage",
    date: "December 7, 2024",
    category: "Hair care",
    excerpt:
      "Patna summers and dry winters both take a toll. Here is how to keep length and shine through it.",
    image: "67540a5f6ca857205dbee1ba_blog-04.avif",
  },
  {
    slug: "your-bridal-beauty-timeline-month-by-month",
    title: "Your bridal beauty timeline, month by month",
    date: "December 2, 2024",
    category: "Bridal",
    excerpt:
      "Book the right treatment at the right time so everything peaks on the morning of the wedding.",
    image: "674d8963c32d54f70dc95a27_blog-05.avif",
  },
  {
    slug: "spa-rituals-that-undo-a-long-week",
    title: "Spa rituals that undo a long week",
    date: "December 2, 2024",
    category: "Spa",
    excerpt:
      "Massage, body polish and scalp therapy — what to pick when you only have one free hour.",
    image: "674d89898c56d9cf02d32034_blog-06.avif",
  },
];
