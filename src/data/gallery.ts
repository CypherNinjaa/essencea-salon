/**
 * Gallery tiles and tab groupings for /gallery.
 *
 * `file` is the AVIF the grid renders; `full` is the full-resolution twin the
 * lightbox opens. The reference ships both — its own lightbox JSON payload
 * points every tile at the `.jpg` while the grid shows the `.avif`.
 */
export type GalleryImage = {
  file: string;
  full: string;
  /** Describes the treatment pictured, for screen readers and the lightbox. */
  alt: string;
};

const images = {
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
  /** Stable key; also used for the reference's `data-w-tab` attribute. */
  slug: string;
  dataWTab: string;
  label: string;
  images: GalleryImage[];
};

export const galleryTabs: GalleryTab[] = [
  {
    slug: "all",
    dataWTab: "Tab 1",
    label: "All gallery",
    images: [
      images.foils,
      images.blowDry,
      images.combOut,
      images.lightener,
      images.wash,
      images.processing,
    ],
  },
  {
    slug: "coloring",
    dataWTab: "Tab 2",
    label: "Hair coloring",
    images: [images.lightener, images.foils],
  },
  {
    slug: "styling",
    dataWTab: "Tab 3",
    label: "Hair styling",
    images: [images.blowDry, images.combOut],
  },
  {
    slug: "treatments",
    dataWTab: "Tab 4",
    label: "Hair treatments",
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
