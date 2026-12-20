// Sample listings shown on the marketing site. They are illustrative only and
// are labelled as such on the page. Titles and locations live in the i18n files.

export const PROPERTY_TYPES = [
  "house",
  "apartment",
  "land",
  "villa",
  "commercial",
  "office",
  "shop",
  "other",
] as const;
export type PropertyType = (typeof PROPERTY_TYPES)[number];
export type ListingKind = "sale" | "rent";

export type Listing = {
  id: "l1" | "l2" | "l3" | "l4" | "l5" | "l6" | "l7" | "l8";
  type: PropertyType;
  kind: ListingKind;
  price: number; // LKR, monthly for rentals
  beds?: number;
  baths?: number;
  area: { value: number; unit: "sqft" | "perches" };
  image: string;
  /** English search terms so "Kandy" matches whatever language is active */
  searchTerms: string;
};

export const unsplash = (id: string, w = 1200) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`;

export const LISTINGS: Listing[] = [
  {
    id: "l1",
    type: "villa",
    kind: "sale",
    price: 185_000_000,
    beds: 5,
    baths: 5,
    area: { value: 4800, unit: "sqft" },
    image: unsplash("1613490493576-7fde63acd811"),
    searchTerms: "bentota galle southern",
  },
  {
    id: "l2",
    type: "house",
    kind: "sale",
    price: 42_000_000,
    beds: 4,
    baths: 3,
    area: { value: 2600, unit: "sqft" },
    image: unsplash("1564013799919-ab600027ffc6"),
    searchTerms: "nugegoda colombo western",
  },
  {
    id: "l3",
    type: "apartment",
    kind: "rent",
    price: 450_000,
    beds: 2,
    baths: 2,
    area: { value: 1250, unit: "sqft" },
    image: unsplash("1545324418-cc1a3fa10c00"),
    searchTerms: "kollupitiya colpetty colombo 03 western",
  },
  {
    id: "l4",
    type: "land",
    kind: "sale",
    price: 32_000_000,
    area: { value: 20, unit: "perches" },
    image: unsplash("1500382017468-9049fed747ef"),
    searchTerms: "peradeniya kandy central",
  },
  {
    id: "l5",
    type: "office",
    kind: "rent",
    price: 1_200_000,
    baths: 4,
    area: { value: 6500, unit: "sqft" },
    image: unsplash("1497366216548-37526070297c"),
    searchTerms: "union place colombo 02 western",
  },
  {
    id: "l6",
    type: "shop",
    kind: "rent",
    price: 220_000,
    baths: 1,
    area: { value: 650, unit: "sqft" },
    image: unsplash("1441986300917-64674bd600d8"),
    searchTerms: "galle fort southern",
  },
  {
    id: "l7",
    type: "house",
    kind: "sale",
    price: 95_000_000,
    beds: 4,
    baths: 4,
    area: { value: 3400, unit: "sqft" },
    image: unsplash("1600585154340-be6161a56a0c"),
    searchTerms: "battaramulla colombo western",
  },
  {
    id: "l8",
    type: "apartment",
    kind: "rent",
    price: 150_000,
    beds: 1,
    baths: 1,
    area: { value: 620, unit: "sqft" },
    image: unsplash("1502672260266-1c1ef2d93688"),
    searchTerms: "dehiwala colombo western",
  },
];

export const CATEGORY_IMAGES: Record<PropertyType, string> = {
  house: unsplash("1570129477492-45c003edd2be", 700),
  apartment: unsplash("1545324418-cc1a3fa10c00", 700),
  land: unsplash("1500382017468-9049fed747ef", 700),
  villa: unsplash("1582268611958-ebfd161ef9cf", 700),
  commercial: unsplash("1486406146926-c627a92ad1ab", 700),
  office: unsplash("1497366216548-37526070297c", 700),
  shop: unsplash("1441986300917-64674bd600d8", 700),
  other: unsplash("1600607687939-ce8a6c25118c", 700),
};

const CURRENCY_PREFIX = { en: "LKR", si: "රු.", ta: "ரூ." } as const;

export function formatLkr(value: number, lang: keyof typeof CURRENCY_PREFIX) {
  return `${CURRENCY_PREFIX[lang]} ${new Intl.NumberFormat("en-LK").format(value)}`;
}
