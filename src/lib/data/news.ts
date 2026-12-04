// src/lib/data/news.ts
// static news list, mirrors live WP posts on /news/
export interface NewsItem {
  title: string;
  href: string;
  src: string;
  date: string;
  category: string;
}

const WP = "https://arkanimalcare.getkgkrunch.com";

export const newsItems: NewsItem[] = [
  {
    title: "ARK Animal Care Joins the Future of Farming Online Panel",
    href: "/ark-animal-care-joins-the-future-of-farming-online-panel/",
    src: `${WP}/wp-content/uploads/2026/10/c3e448c9-e810-4ae3-9ad7-7ebc7405c49b_FutureOfFarming_flyer.jpg`,
    date: "October 15, 2026",
    category: "News",
  },
  {
    title: "Ark Animal Care to Attend IPHS Symposium 2026",
    href: "/ark-animal-care-to-attend-iphs-symposium-2026/",
    src: `${WP}/wp-content/uploads/2026/04/IPHS_pic.jpg`,
    date: "April 8, 2026",
    category: "News",
  },
  {
    title: "From Birth to Survival: The 6 Critical Challenges Lambs Face During Lambing Season",
    href: "/from-birth-to-survival-the-6-critical-challenges-lambs-face-during-lambing-season/",
    src: `${WP}/wp-content/uploads/2026/01/Lambing-_Blog_.jpg`,
    date: "January 9, 2026",
    category: "News",
  },
  {
    title: "Dairy Farmers Share Success with Udder-Vital Bolus for Udder Health",
    href: "/dairy-farmers-share-success-with-udder-vital-bolus-for-udder-health/",
    src: `${WP}/wp-content/uploads/2025/12/ALRT6290_low-1-scaled.jpg`,
    date: "December 10, 2025",
    category: "News",
  },
  {
    title: "Christmas Schedule",
    href: "/christmas-schedule/",
    src: `${WP}/wp-content/uploads/2024/12/christmas-hours.webp`,
    date: "December 16, 2024",
    category: "Uncategorized",
  },
  {
    title: "New Charcovet Gel From Ark Animal Care",
    href: "/new-charcovet-gel-from-ark-animal-care/",
    src: `${WP}/wp-content/uploads/2022/02/charcovet.jpg`,
    date: "February 24, 2022",
    category: "News",
  },
  {
    title: "Staldren®",
    href: "/staldren/",
    src: `${WP}/wp-content/uploads/2019/07/Staldren-Packshot.jpg`,
    date: "August 27, 2020",
    category: "News",
  },
  {
    title: "DERBYMED to sponsor the new Amateur Spring Tour 2020.",
    href: "/derbymed-to-sponsor-the-new-amateur-spring-tour-2020/",
    src: `${WP}/wp-content/uploads/2017/09/logo150.png`,
    date: "February 20, 2020",
    category: "Uncategorized",
  },
  {
    title: "Scour",
    href: "/hello-world/",
    src: `${WP}/wp-content/uploads/2014/04/ARK_QUATRO_PACK.png`,
    date: "April 14, 2014",
    category: "News",
  },
];
