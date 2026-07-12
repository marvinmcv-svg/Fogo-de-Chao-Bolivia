import { db } from "@/lib/db";

export type SettingMap = Record<string, string>;

export async function getSettings(): Promise<SettingMap> {
  const rows = await db.siteSetting.findMany();
  const map: SettingMap = {};
  for (const r of rows) map[r.key] = r.value;
  return map;
}

export async function getVisibleCuts() {
  return db.meatCut.findMany({
    where: { visible: true },
    orderBy: { order: "asc" },
  });
}

export async function getVisibleGallery() {
  return db.galleryItem.findMany({
    where: { visible: true },
    orderBy: { order: "asc" },
  });
}

export async function getVisibleTestimonials() {
  return db.testimonial.findMany({
    where: { visible: true },
    orderBy: { order: "asc" },
  });
}

export async function getVisiblePricing() {
  return db.pricingTier.findMany({
    where: { visible: true },
    orderBy: { order: "asc" },
  });
}

export async function getVisibleVideos() {
  return db.videoShowcase.findMany({
    where: { visible: true },
    orderBy: { order: "asc" },
  });
}

export interface PublicSiteData {
  settings: SettingMap;
  cuts: Awaited<ReturnType<typeof getVisibleCuts>>;
  gallery: Awaited<ReturnType<typeof getVisibleGallery>>;
  testimonials: Awaited<ReturnType<typeof getVisibleTestimonials>>;
  pricing: Awaited<ReturnType<typeof getVisiblePricing>>;
  videos: Awaited<ReturnType<typeof getVisibleVideos>>;
}

export async function getPublicSiteData(): Promise<PublicSiteData> {
  const [settings, cuts, gallery, testimonials, pricing, videos] = await Promise.all([
    getSettings(),
    getVisibleCuts(),
    getVisibleGallery(),
    getVisibleTestimonials(),
    getVisiblePricing(),
    getVisibleVideos(),
  ]);
  return { settings, cuts, gallery, testimonials, pricing, videos };
}

/** Static, design-time data that doesn't need to be admin-editable. */
export const EXPERIENCE_STEPS = [
  {
    num: "01",
    title: "Siéntate",
    desc: "El comensal recibe el token verde. Mientras permanezca del lado verde, el desfile de cortes no se detiene.",
  },
  {
    num: "02",
    title: "Elige",
    desc: "Los gaúchos circulan con espadas humeantes. Tú decides qué cortes y en qué punto deseas cada uno.",
  },
  {
    num: "03",
    title: "Disfruta",
    desc: "Picanha, fraldinha, costela, linguiça — cortados al momento sobre tu mesa, una y otra vez.",
  },
  {
    num: "04",
    title: "Pausa",
    desc: "Gira el token al rojo para respirar, conversar o visitar la Market Table. Vuelve al verde cuando quieras más.",
  },
];

export const MARKET_TABLE_ITEMS = [
  "Ensaladas frescas de la huerta",
  "Quesos curados & embutidos",
  "Feijoada tradicional",
  "Moqueca bahiana",
  "Pan de queso brasileño",
  "Vegetales a la parrilla",
  "Salsas chimichurri & vinagretas",
  "Frutas tropicales de temporada",
];

/** Static hero/about image picks (kept in code; gallery is DB-driven). */
export const STATIC_IMAGES = {
  hero: "https://sfile.chatglm.cn/images-ppt/ede9bacfbea2.png",
  about: "https://sfile.chatglm.cn/images-ppt/0f868a5c76cb.jpg",
  aboutSecondary: "https://sfile.chatglm.cn/images-ppt/c4c2ee8a75a1.jpg",
  fire: "https://sfile.chatglm.cn/images-ppt/dd4d416ae992.jpg",
  texture: "https://sfile.chatglm.cn/images-ppt/67899f7e452b.jpg",
  reservation: "https://sfile.chatglm.cn/images-ppt/8c7686c5eea2.jpg",
  marketTable: "https://sfile.chatglm.cn/images-ppt/9cc31338d289.jpg",
  // Extra Instagram-style imagery for new sections
  ig: {
    meat1: "https://sfile.chatglm.cn/images-ppt/01822b14ab5f.jpg",
    meat2: "https://sfile.chatglm.cn/images-ppt/01028b3ce132.jpg",
    meat3: "https://sfile.chatglm.cn/images-ppt/453d3040d852.jpg",
    detail: "https://sfile.chatglm.cn/images-ppt/ed8a39663bf4.jpg",
    gaucho: "https://sfile.chatglm.cn/images-ppt/8b9802b7e6ac.jpg",
    carving: "https://sfile.chatglm.cn/images-ppt/e9f3c5e9563f.jpg",
    picanha: "https://sfile.chatglm.cn/images-ppt/c303966d0e66.jpg",
    cocktail: "https://sfile.chatglm.cn/images-ppt/2a6bc7ab510c.jpg",
    caipirinha: "https://sfile.chatglm.cn/images-ppt/b819c2f1de3f.jpg",
    pao: "https://sfile.chatglm.cn/images-ppt/46c219aa7df9.jpg",
    dessert: "https://sfile.chatglm.cn/images-ppt/be1be7886c41.jpg",
    celebration: "https://sfile.chatglm.cn/images-ppt/46bc9b266c9f.jpg",
    toast: "https://sfile.chatglm.cn/images-ppt/ecd0ba92c905.jpg",
  },
};
