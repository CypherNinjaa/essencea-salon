/** Single source of truth for business details used across the site. */
export const site = {
  name: "Essencea",
  fullName: "Essencea Unisex Salon",
  owners: [
    { name: "Aditya Agarwal", role: "Owner & Founder" },
    {
      name: "Dev Jyoti",
      role: "Owner & Founder",
      instagram: "https://www.instagram.com/devjyoti_vip",
    },
  ],
  phone: "+91 92644 31944",
  phoneHref: "tel:+919264431944",
  ownerPhone: "+91 99340 00003",
  ownerPhoneHref: "tel:+919934000003",
  whatsapp: "https://wa.me/919264431944",
  email: "essenceasalon@gmail.com",
  address: "Grand Apartment, Dak Bungalow Road, Patna",
  hours: [
    { days: "Mon, Wed–Sat:", time: "11:00 AM – 8:30 PM" },
    { days: "Sunday:", time: "10:00 AM – 8:30 PM" },
    { days: "Tuesday:", time: "Closed" },
  ],
  social: {
    facebook: "https://www.facebook.com/share/1BbPkfDzw7/?mibextid=wwXIfr",
    instagram: "https://www.instagram.com/essencea.salon?igsh=MTI1ZnY0ZHRzYTM3Nw==",
    youtube: "https://youtube.com/@essenceastudio?si=QYM7U_IeFALGYbic",
  },
} as const;

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

export const asset = (path: string) => {
  if (!path) return "";
  if (path.startsWith("http")) return path;
  const clean = path.startsWith("/") ? path : `/${path}`;
  return `${basePath}${clean}`;
};

/** Asset base for the extracted Hairlux media in /public/hx. Safe for local absolute paths and GitHub Pages. */
export const hx = (file: string) => {
  if (!file) return "";
  if (file.startsWith("http")) return file;
  if (file.startsWith("/")) return asset(file);
  return asset(`/hx/${file}`);
};

/**
 * Real Essencea locations. The reference template shows three branches in a
 * 3-column grid; Essencea has one, so the pages render a single centred card
 * rather than inventing addresses. Add entries here and both the contact and
 * about pages pick them up (they switch to the reference grid at 2+).
 */
export const locations = [
  {
    title: `${site.name} — Dak Bungalow Road`,
    address: site.address,
    image: "67499d3e5a64a971681f6f3f_location-image-01.avif",
  },
] as const;

export const mapsUrl = (address: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;


export const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Membership", href: "/membership" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
] as const;

/**
 * Google Maps embed for the contact page.
 *
 * Deliberately the keyless `?q=&output=embed` form: the signed Embed API needs
 * a billable key, and shipping one in client HTML would expose it. This variant
 * needs no key and no account. Swap to the Embed API if the pin ever needs to
 * be a specific Place ID rather than an address search.
 */
export const mapsEmbedUrl = (address: string) =>
  `https://www.google.com/maps?q=${encodeURIComponent(address)}&output=embed`;
