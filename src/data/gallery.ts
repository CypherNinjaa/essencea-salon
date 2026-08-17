/**
 * Gallery tiles and tab groupings for /gallery.
 */
export type GalleryImage = {
  file: string;
  full: string;
  alt: string;
};

export const images = {
  bridal1: {
    file: "/services/bridal-airbrush-1.jpg",
    full: "/services/bridal-airbrush-1.jpg",
    alt: "HD Airbrush bridal makeup look at Essencea Salon Patna",
  },
  bridal2: {
    file: "/services/bridal-airbrush-2.jpg",
    full: "/services/bridal-airbrush-2.jpg",
    alt: "Airbrush bridal glam makeover with radiant complexion",
  },
  bridal3: {
    file: "/services/bridal-airbrush-3.jpg",
    full: "/services/bridal-airbrush-3.jpg",
    alt: "Festive engagement & sangeet airbrush makeup detail",
  },
  bridal4: {
    file: "/services/bridal-airbrush-4.jpg",
    full: "/services/bridal-airbrush-4.jpg",
    alt: "Bridal airbrush makeup transformation with traditional jewelry",
  },
  updo1: {
    file: "/services/hair-updo-1.jpg",
    full: "/services/hair-updo-1.jpg",
    alt: "Half-up soft curls hair styling for festive occasion at Essencea Patna",
  },
  updo2: {
    file: "/services/hair-updo-2.jpg",
    full: "/services/hair-updo-2.jpg",
    alt: "Bridal hair up-do styling with voluminous curls and back draping",
  },
  updo3: {
    file: "/services/hair-updo-3.jpg",
    full: "/services/hair-updo-3.jpg",
    alt: "Half-up hairstyle accessorized with baby's breath flowers",
  },
  updo4: {
    file: "/services/hair-updo-4.jpg",
    full: "/services/hair-updo-4.jpg",
    alt: "Elegant braided updo bun decorated with white floral gajra",
  },
  nail1: {
    file: "/services/nail-art-1.jpg",
    full: "/services/nail-art-1.jpg",
    alt: "Custom gel nail art extensions at Essencea Salon Patna",
  },
  nail2: {
    file: "/services/nail-art-2.jpg",
    full: "/services/nail-art-2.jpg",
    alt: "Intricate metallic & stone studded nail art design",
  },
  foils: {
    file: "6749adc1068456d5753373fb_gallery-image-08.avif",
    full: "6749adc1068456d5753373fb_gallery-image-08.jpg",
    alt: "Foil highlights being packed section by section",
  },
  blowDry: {
    file: "6749adc1df205cf241f7f5a7_gallery-image-05.avif",
    full: "6749adc1df205cf241f7f5a7_gallery-image-05.jpg",
    alt: "Blow-dry finish shaped with a round brush",
  },
  combOut: {
    file: "6749adc112a57a1218dd9b20_gallery-image-06.avif",
    full: "6749adc112a57a1218dd9b20_gallery-image-06.jpg",
    alt: "Balayage comb-out at the mirror station",
  },
  lightener: {
    file: "6749adc1bf1ef8b8c1be05e0_gallery-image-07.avif",
    full: "6749adc1bf1ef8b8c1be05e0_gallery-image-07.jpg",
    alt: "Lightener brushed through sectioned hair",
  },
  wash: {
    file: "6749adc1790509f7205fa145_gallery-image-09.avif",
    full: "6749adc1790509f7205fa145_gallery-image-09.jpg",
    alt: "Scalp and hair wash at the shampoo basin",
  },
  processing: {
    file: "6749adc101aab78f642ca603_gallery-image-10.avif",
    full: "6749adc101aab78f642ca603_gallery-image-10.jpg",
    alt: "Conditioning treatment processing under a hooded dryer",
  },
} satisfies Record<string, GalleryImage>;

export type GalleryTab = {
  slug: string;
  dataWTab: string;
  label: string;
  count: number;
  images: GalleryImage[];
};

export const galleryTabs: GalleryTab[] = [
  {
    slug: "all",
    dataWTab: "Tab 1",
    label: "All Gallery",
    count: 16,
    images: [
      images.bridal1,
      images.updo1,
      images.nail1,
      images.bridal2,
      images.updo2,
      images.nail2,
      images.bridal3,
      images.updo3,
      images.foils,
      images.bridal4,
      images.updo4,
      images.blowDry,
      images.combOut,
      images.lightener,
      images.wash,
      images.processing,
    ],
  },
  {
    slug: "bridal",
    dataWTab: "Tab 2",
    label: "Airbrush Bridal",
    count: 4,
    images: [images.bridal1, images.bridal2, images.bridal3, images.bridal4],
  },
  {
    slug: "updo",
    dataWTab: "Tab 3",
    label: "Hair Up-Do",
    count: 4,
    images: [images.updo1, images.updo2, images.updo3, images.updo4],
  },
  {
    slug: "nails",
    dataWTab: "Tab 4",
    label: "Nail Art",
    count: 2,
    images: [images.nail1, images.nail2],
  },
  {
    slug: "coloring",
    dataWTab: "Tab 5",
    label: "Hair Coloring",
    count: 2,
    images: [images.lightener, images.foils],
  },
  {
    slug: "styling",
    dataWTab: "Tab 6",
    label: "Hair Styling",
    count: 4,
    images: [images.updo1, images.updo3, images.blowDry, images.combOut],
  },
  {
    slug: "treatments",
    dataWTab: "Tab 7",
    label: "Treatments",
    count: 2,
    images: [images.wash, images.processing],
  },
];

/** The two poster tiles in the "Video gallery" grid. */
export const galleryVideos = [
  {
    file: "675fcbd2a23998da10fb744c_Video-image-01.avif",
    alt: "Stylist finishing a client's cut and blow-dry",
  },
  {
    file: "675fcbd22fdc773e441899f6_Video-image-02.avif",
    alt: "Colour being applied at the styling chair",
  },
];
