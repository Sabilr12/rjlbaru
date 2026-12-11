import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["id", "en"],
  defaultLocale: "id",
  localePrefix: "always",
  pathnames: {
    "/": "/",
    "/produk": {
      id: "/produk",
      en: "/products",
    },
    "/produk/[slug]": {
      id: "/produk/[slug]",
      en: "/products/[slug]",
    },
    "/standar-bahan": {
      id: "/standar-bahan",
      en: "/standards-materials",
    },
    "/klien": {
      id: "/klien",
      en: "/clients",
    },
    "/tentang-kami": {
      id: "/tentang-kami",
      en: "/about",
    },
    "/kontak": {
      id: "/kontak",
      en: "/contact",
    },
    "/privasi": {
      id: "/privasi",
      en: "/privacy",
    },
  },
});

export type AppLocale = (typeof routing.locales)[number];
