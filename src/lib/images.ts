export const PRATHA_IMAGES = {
  aarti: "/images/hero-puja-aarti.jpg",
  temple: "/images/hero-temple-gopuram.jpg",
  havan: "/images/puja-havan-homam.jpg",
  shiva: "/images/hero-puja-aarti.jpg",
  prasad: "/images/seva-prasad-thali.jpg",
  festival: "/images/gyan-festival-diyas.jpg",
} as const;

export const HERO_MARQUEE_PHOTOS = [
  PRATHA_IMAGES.aarti,
  PRATHA_IMAGES.temple,
  PRATHA_IMAGES.havan,
  PRATHA_IMAGES.shiva,
  PRATHA_IMAGES.prasad,
  PRATHA_IMAGES.festival,
];

const PUJA_POOL = [
  PRATHA_IMAGES.aarti,
  PRATHA_IMAGES.havan,
  PRATHA_IMAGES.shiva,
  PRATHA_IMAGES.prasad,
  PRATHA_IMAGES.temple,
  PRATHA_IMAGES.festival,
];

export function pickFallbackImage(
  hint?: string,
  index = 0,
  kind: "puja" | "temple" | "seva" | "festival" | "article" | "store" = "puja"
): string {
  const text = (hint || "").toLowerCase();

  if (
    text.includes("shiva") ||
    text.includes("shiv") ||
    text.includes("jyotirlinga") ||
    text.includes("omkareshwar") ||
    text.includes("rudra") ||
    text.includes("abhishekam") ||
    text.includes("mahadev") ||
    text.includes("kashi")
  ) {
    return PRATHA_IMAGES.shiva;
  }

  if (
    text.includes("havan") ||
    text.includes("homam") ||
    text.includes("yajna") ||
    text.includes("navagraha") ||
    text.includes("shanti") ||
    text.includes("ganesh") ||
    text.includes("sudarshana")
  ) {
    return PRATHA_IMAGES.havan;
  }

  if (
    text.includes("prasad") ||
    text.includes("bhet") ||
    text.includes("seva") ||
    text.includes("daan") ||
    text.includes("gau") ||
    text.includes("anna") ||
    text.includes("thali") ||
    text.includes("store")
  ) {
    return PRATHA_IMAGES.prasad;
  }

  if (
    text.includes("festival") ||
    text.includes("diwali") ||
    text.includes("diya") ||
    text.includes("deep") ||
    text.includes("navratri") ||
    text.includes("aarti") ||
    text.includes("jayanti")
  ) {
    return PRATHA_IMAGES.festival;
  }

  if (
    text.includes("temple") ||
    text.includes("mandir") ||
    text.includes("sabarimala") ||
    text.includes("padmanabha") ||
    text.includes("dham") ||
    text.includes("peeth")
  ) {
    return PRATHA_IMAGES.temple;
  }

  if (kind === "temple") return index % 2 === 0 ? PRATHA_IMAGES.temple : PRATHA_IMAGES.shiva;
  if (kind === "seva") return index % 2 === 0 ? PRATHA_IMAGES.prasad : PRATHA_IMAGES.aarti;
  if (kind === "festival") return index % 2 === 0 ? PRATHA_IMAGES.festival : PRATHA_IMAGES.aarti;
  if (kind === "article") return index % 2 === 0 ? PRATHA_IMAGES.festival : PRATHA_IMAGES.temple;
  if (kind === "store") return index % 2 === 0 ? PRATHA_IMAGES.prasad : PRATHA_IMAGES.havan;

  return PUJA_POOL[Math.abs(index) % PUJA_POOL.length];
}
