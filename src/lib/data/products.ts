// src/lib/data/products.ts
// static product list, mirrors live WP WooCommerce listing content (our-products_en, brand/bolus-range)
export interface ProductListItem {
  name: string;
  href: string;
  src: string;
  bolus?: boolean;
  cattle?: boolean;
}

const WP = "https://arkanimalcare.getkgkrunch.com";

export const allProducts: ProductListItem[] = [
  { name: "AMINOFEED", href: "/product/aminofeed/", src: `${WP}/wp-content/uploads/2020/09/Aminofeed-NOOGM-PACK-SHOT-450x450.jpg` },
  { name: "Ark Calf Saver", href: "/product/calf-saver/", src: `${WP}/wp-content/uploads/2019/10/Calfsaver_1-450x450.png`, cattle: true },
  { name: "Ark Colostart for Calves", href: "/product/ark-colostart-for-calves/", src: `${WP}/wp-content/uploads/2014/07/ColostartForCalves-450x450.jpg`, cattle: true },
  { name: "ARKGUARD CALF", href: "/product/arkguard-calf/", src: `${WP}/wp-content/uploads/2026/11/ARKGUARD_-SQUARE-450x450.jpg`, cattle: true },
  { name: "Biotin-Hoof Bolus", href: "/biotin-hoof-bolus", src: `${WP}/wp-content/uploads/2020/06/BolusBiotinHoofPackshot-450x450.jpg`, bolus: true },
  { name: "Calcium Bolus", href: "/calcium-bolus", src: `${WP}/wp-content/uploads/2025/12/Calcium_Bolus-450x450.jpg`, bolus: true },
  { name: "Charcovet Gel", href: "/product/charcovet-gel/", src: `${WP}/wp-content/uploads/2022/01/CharcovetCDU-Open-min-450x450.jpg`, cattle: true },
  { name: "Flash Bolus", href: "/flash-bolus-and-nopa-bolus#flash-bolus", src: `${WP}/wp-content/uploads/2020/06/BolusFlashPackshot-450x450.jpg`, bolus: true },
  { name: "Hydrafast", href: "/product/hydrafast/", src: `${WP}/wp-content/uploads/2020/07/HydrafastSachetPackshot_lowres-450x450.jpg`, cattle: true },
  { name: "Keraderm", href: "/product/keraderm/", src: `${WP}/wp-content/uploads/2017/09/Keraderm-450x450.png` },
  { name: "Lubreze", href: "/product/lubreze/", src: `${WP}/wp-content/uploads/2019/08/lubreze-450x450.webp`, cattle: true },
  { name: "MOBILITY HCC", href: "/product/mobility-hcc/", src: `${WP}/wp-content/uploads/2017/09/hcc-450x450.jpg` },
  { name: "Myocrescat", href: "/product/myocrescat/", src: `${WP}/wp-content/uploads/2017/09/Myocrescat-450x450.png` },
  { name: "NANUT FOAL", href: "/product/nanut-foal/", src: `${WP}/wp-content/uploads/2020/09/NANUT-FOAL-RESIZED-450x450.jpg` },
  { name: "Nopa Bolus", href: "/flash-bolus-and-nopa-bolus#nopa-bolus", src: `${WP}/wp-content/uploads/2020/06/BolusNopaPackshot-450x450.jpg`, bolus: true },
  { name: "Orysanol -E", href: "/product/orysanol-e/", src: `${WP}/wp-content/uploads/2017/09/OrysanolE-450x450.png` },
  { name: "PRIMOLATTE", href: "/product/primolatte/", src: `${WP}/wp-content/uploads/2020/09/Primolatte-NO-OGM-PACK-SHOT-450x450.jpg` },
  { name: "Pro Bac", href: "/product/pro-bac/", src: `${WP}/wp-content/uploads/2019/02/ARK-PRO-BAC-2500g-tub-lr-e1549467697109-450x450.jpg` },
  { name: "Pro Copper & Cobalt", href: "/product/pro-copper-cobalt/", src: `${WP}/wp-content/uploads/2019/02/ARK-PRO-COPPER-COBALT-1-Litre-lr-e1549470873650-450x450.jpg` },
  { name: "Pro Cud", href: "/product/pro-cud/", src: `${WP}/wp-content/uploads/2019/02/ProCudPackshot-450x450.jpg`, cattle: true },
  { name: "Pro Fertility", href: "/product/pro-fertility/", src: `${WP}/wp-content/uploads/2019/02/ARK-PRO-FERTILITY-1-Litre-lr-e1549470237648-450x450.jpg` },
  { name: "Pro Muscle", href: "/product/pro-muscle/", src: `${WP}/wp-content/uploads/2019/02/ARK-PRO-MUSCLE-1-Litre-lr-e1549472450752-450x450.jpg` },
  { name: "Pro Selco", href: "/product/pro-selco/", src: `${WP}/wp-content/uploads/2019/02/ARK-PRO-SELCO-1-Litre-lr-e1549472263463-450x450.jpg` },
  { name: "Recofast Entericum", href: "/product/recofast-entericum/", src: `${WP}/wp-content/uploads/2019/08/Recofast-Entericum-100gr-RESIZED-450x450.jpg`, cattle: true },
  { name: "Recofast Liquid 100ml", href: "/product/recofast-liquid-100ml/", src: `${WP}/wp-content/uploads/2019/08/Recofast-Caixa-Vial-vial-aplicador-RESIZED_opt.jpg`, cattle: true },
  { name: "Respimin", href: "/product/respimin/", src: `${WP}/wp-content/uploads/2020/08/RESPINIM-450x450.jpg` },
  { name: "Udder-Vital Bolus", href: "/udder-vital-bolus", src: `${WP}/wp-content/uploads/2020/06/BolusUdderVitalPackshot-450x450.jpg`, bolus: true },
  { name: "Ulcosan", href: "/product/ulcosan/", src: `${WP}/wp-content/uploads/2017/09/Ulcosan-450x450.png` },
  { name: "Ark First Start For Lambs", href: "/product/ark-first-start-for-lambs/", src: `${WP}/wp-content/uploads/2014/07/FirstStartLambs110ml_1.jpg-450x450.png` },
  { name: "Ark Colostart for Lambs", href: "/product/ark-colostart-for-lambs/", src: `${WP}/wp-content/uploads/2021/02/ColostartLambs250g-450x450.jpg` },
];

export const bolusProducts = allProducts.filter((p) => p.bolus);
export const cattleProducts = allProducts.filter((p) => p.cattle);

export const categoryFilters = [
  { label: "All products", href: "/our-products_en/" },
  { label: "Cattle", href: "/product-category/cattle/" },
  { label: "Sheep", href: "/product-category/sheep/" },
  { label: "Pigs", href: "/product-category/pig/" },
  { label: "Horses", href: "/product-category/horses/" },
  { label: "Farm hygiene", href: "/product-category/enviromental-products/" },
  { label: "Bolus range", href: "/brand/bolus-range/" },
];
