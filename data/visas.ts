export interface VisaDestination {
  slug: string;
  country: string;
  /** ISO 3166-1 alpha-2 code, used for the flag image */
  code: string;
}

export const VISA_ORIGIN = "Dubai";

/** Exact order requested by the client */
export const visaDestinations: VisaDestination[] = [
  { slug: "argentina", country: "Argentina", code: "ar" },
  { slug: "albania", country: "Albania", code: "al" },
  { slug: "germany", country: "Germany", code: "de" },
  { slug: "greece", country: "Greece", code: "gr" },
  { slug: "italy", country: "Italy", code: "it" },
  { slug: "denmark", country: "Denmark", code: "dk" },
  { slug: "spain", country: "Spain", code: "es" },
  { slug: "ireland", country: "Ireland", code: "ie" },
  { slug: "thailand", country: "Thailand", code: "th" },
  { slug: "turkey", country: "Turkey", code: "tr" },
  { slug: "saudi-arabia", country: "Saudi Arabia", code: "sa" },
  { slug: "singapore", country: "Singapore", code: "sg" },
  { slug: "japan", country: "Japan", code: "jp" },
  { slug: "malta", country: "Malta", code: "mt" },
  { slug: "canada", country: "Canada", code: "ca" },
];

/** Flag images from flagcdn.com. Two sizes for sharp display on high-density screens. */
export const flagSrc = (code: string, width: 160 | 320 = 160) =>
  `https://flagcdn.com/w${width}/${code}.png`;