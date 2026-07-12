/* eslint-disable */
import { db } from "../src/lib/db";

async function main() {
  console.log("Seeding database...");

  // ---------- MeatCut ----------
  const cuts = [
    { name: "Picanha", origin: "Corte Principal", desc: "La corona del churrasco. Tapita de lomo con capa de grasa dorada al fuego, la firma inconfundible de la casa.", img: "https://sfile.chatglm.cn/images-ppt/563b543c65a6.jpg", order: 1 },
    { name: "Fraldinha", origin: "Sur de Brasil", desc: "Bife de vacío con veteado intenso. Marmoleo profundo, sabor robusto, ternura excepcional.", img: "https://sfile.chatglm.cn/images-ppt/8e495791664b.jpg", order: 2 },
    { name: "Costela", origin: "Río Grande do Sul", desc: "Costillar curado lentamente sobre brasas por doce horas. Se desprende del hueso, ahumado y tierno.", img: "https://sfile.chatglm.cn/images-ppt/6cf5ab0648a3.jpg", order: 3 },
    { name: "Alcatra", origin: "Tradición Gaúcha", desc: "Lomo redondo asado entero en espada, cortado en rebanadas rosadas con sal marina de flor.", img: "https://sfile.chatglm.cn/images-ppt/891e44021b9b.jpg", order: 4 },
    { name: "Linguiça", origin: "Receta Artesanal", desc: "Chorizo brasileño adobado con ajo y vino, flameado hasta que la piel chisporrotea.", img: "https://sfile.chatglm.cn/images-ppt/afbc9024c2f3.jpg", order: 5 },
    { name: "Cordeiro", origin: "Cordero del Altiplano", desc: "Chuletas de cordero marinadas con hierbas del huerto, brasas vivas, hueso tostado.", img: "https://sfile.chatglm.cn/images-ppt/26c0f02962b8.jpg", order: 6 },
  ];
  for (const c of cuts) {
    await db.meatCut.upsert({
      where: { id: `seed-cut-${c.order}` },
      update: { ...c },
      create: { id: `seed-cut-${c.order}`, ...c },
    });
  }
  console.log(`  ✓ ${cuts.length} meat cuts`);

  // ---------- GalleryItem ----------
  const gallery = [
    { src: "https://sfile.chatglm.cn/images-ppt/566f495aef6b.jpg", tag: "Rodizio", span: "tall", order: 1 },
    { src: "https://sfile.chatglm.cn/images-ppt/dd4d416ae992.jpg", tag: "Fuego", span: "wide", order: 2 },
    { src: "https://sfile.chatglm.cn/images-ppt/c4c2ee8a75a1.jpg", tag: "Gaúcho", span: "normal", order: 3 },
    { src: "https://sfile.chatglm.cn/images-ppt/9cc31338d289.jpg", tag: "Market Table", span: "normal", order: 4 },
    { src: "https://sfile.chatglm.cn/images-ppt/1ef611142ba7.jpg", tag: "Salón", span: "wide", order: 5 },
    { src: "https://sfile.chatglm.cn/images-ppt/300636f88d31.jpg", tag: "Cava", span: "normal", order: 6 },
    { src: "https://sfile.chatglm.cn/images-ppt/62868e80e2cc.jpg", tag: "Carving", span: "tall", order: 7 },
    { src: "https://sfile.chatglm.cn/images-ppt/b39e809c1836.jpeg", tag: "Parrilla", span: "normal", order: 8 },
    { src: "https://sfile.chatglm.cn/images-ppt/158363b4542d.jpg", tag: "Cena", span: "wide", order: 9 },
    { src: "https://sfile.chatglm.cn/images-ppt/37bef304ea82.jpg", tag: "Brasas", span: "normal", order: 10 },
    // New Instagram-style images
    { src: "https://sfile.chatglm.cn/images-ppt/01822b14ab5f.jpg", tag: "Carne", span: "normal", order: 11 },
    { src: "https://sfile.chatglm.cn/images-ppt/01028b3ce132.jpg", tag: "Fuego", span: "tall", order: 12 },
    { src: "https://sfile.chatglm.cn/images-ppt/453d3040d852.jpg", tag: "Parrilla", span: "normal", order: 13 },
    { src: "https://sfile.chatglm.cn/images-ppt/ed8a39663bf4.jpg", tag: "Detalles", span: "wide", order: 14 },
    { src: "https://sfile.chatglm.cn/images-ppt/8b9802b7e6ac.jpg", tag: "Gaúcho", span: "normal", order: 15 },
    { src: "https://sfile.chatglm.cn/images-ppt/e9f3c5e9563f.jpg", tag: "Carving", span: "normal", order: 16 },
    { src: "https://sfile.chatglm.cn/images-ppt/c303966d0e66.jpg", tag: "Picanha", span: "tall", order: 17 },
    { src: "https://sfile.chatglm.cn/images-ppt/2a6bc7ab510c.jpg", tag: "Cocteles", span: "normal", order: 18 },
    { src: "https://sfile.chatglm.cn/images-ppt/b819c2f1de3f.jpg", tag: "Caipirinha", span: "wide", order: 19 },
    { src: "https://sfile.chatglm.cn/images-ppt/46c219aa7df9.jpg", tag: "Pão de Queijo", span: "normal", order: 20 },
    { src: "https://sfile.chatglm.cn/images-ppt/be1be7886c41.jpg", tag: "Postre", span: "normal", order: 21 },
    { src: "https://sfile.chatglm.cn/images-ppt/46bc9b266c9f.jpg", tag: "Celebración", span: "wide", order: 22 },
    { src: "https://sfile.chatglm.cn/images-ppt/ecd0ba92c905.jpg", tag: "Brindis", span: "normal", order: 23 },
  ];
  for (const g of gallery) {
    await db.galleryItem.upsert({
      where: { id: `seed-gallery-${g.order}` },
      update: { ...g },
      create: { id: `seed-gallery-${g.order}`, ...g },
    });
  }
  console.log(`  ✓ ${gallery.length} gallery items`);

  // ---------- Testimonial ----------
  const testimonials = [
    { quote: "La mejor experiencia de carnes que he vivido en Bolivia. La picanha se deshace en la boca y el servicio gaúcho es impecable.", name: "Carolina Suárez", role: "Foodie · Santa Cruz", rating: 5, order: 1 },
    { quote: "Un viaje a Brasil sin salir de Santa Cruz. El ambiente es cálido, elegante y el desfile de cortes no termina nunca. Inolvidable.", name: "Roberto Méndez", role: "Crítico gastronómico", rating: 5, order: 2 },
    { quote: "Celebramos un aniversario y superó toda expectativa. La Market Table por sí sola ya vale la pena. Volveremos sin duda.", name: "Valentina Roca", role: "Cliente frecuente", rating: 5, order: 3 },
    { quote: "El servicio impecable, las carnes en su punto exacto. El ambiente te transporta. Un lujo tener esto en Santa Cruz.", name: "Andrés Paz", role: "Empresario", rating: 5, order: 4 },
  ];
  for (const t of testimonials) {
    await db.testimonial.upsert({
      where: { id: `seed-testimonial-${t.order}` },
      update: { ...t },
      create: { id: `seed-testimonial-${t.order}`, ...t },
    });
  }
  console.log(`  ✓ ${testimonials.length} testimonials`);

  // ---------- PricingTier ----------
  const tiers = [
    {
      name: "Almuerzo Rodizio",
      price: "Bs 245",
      per: "por persona",
      hours: "Martes a Viernes · 11:30 – 14:30",
      features: JSON.stringify([
        "Cortes premium ilimitados",
        "Acceso completo a la Market Table",
        "Guarniciones tradicionales",
        "Pan de queso brasileño",
      ]),
      featured: false,
      order: 1,
    },
    {
      name: "Cena Rodizio",
      price: "Bs 320",
      per: "por persona",
      hours: "Todas las noches · 19:00 – 22:00",
      features: JSON.stringify([
        "Cortes premium ilimitados",
        "Market Table gourmet completa",
        "Selección de cortes especiales del chef",
        "Postre de la casa incluido",
        "Sommelier a disposición",
      ]),
      featured: true,
      order: 2,
    },
    {
      name: "Market Table",
      price: "Bs 120",
      per: "por persona",
      hours: "Todos los días",
      features: JSON.stringify([
        "Acceso completo a la Market Table",
        "Sin servicio de carnes",
        "Ideal para acompañantes",
        "Bebidas a parte",
      ]),
      featured: false,
      order: 3,
    },
  ];
  for (const t of tiers) {
    await db.pricingTier.upsert({
      where: { id: `seed-pricing-${t.order}` },
      update: { ...t },
      create: { id: `seed-pricing-${t.order}`, ...t },
    });
  }
  console.log(`  ✓ ${tiers.length} pricing tiers`);

  // ---------- VideoShowcase ----------
  const videos = [
    { title: "Fuego & Brasas", src: "/videos/grill-1.mp4", poster: "https://sfile.chatglm.cn/images-ppt/dd4d416ae992.jpg", desc: "El corazón de la parrilla arde toda la noche.", order: 1 },
    { title: "El Arte del Corte", src: "/videos/grill-2.mp4", poster: "https://sfile.chatglm.cn/images-ppt/c4c2ee8a75a1.jpg", desc: "Cada skewer se talla al momento sobre tu mesa.", order: 2 },
    { title: "Parrilla Gaúcha", src: "/videos/grill-3.mp4", poster: "https://sfile.chatglm.cn/images-ppt/563b543c65a6.jpg", desc: "La tradición centenaria del sur de Brasil, viva.", order: 3 },
    { title: "Carne & Sal", src: "/videos/grill-4.mp4", poster: "https://sfile.chatglm.cn/images-ppt/8e495791664b.jpg", desc: "Sal de flor, fuego lento, paciencia gaúcha.", order: 4 },
    { title: "Llamas Vivas", src: "/videos/grill-5.mp4", poster: "https://sfile.chatglm.cn/images-ppt/6cf5ab0648a3.jpg", desc: "Cuando la grasa besa la brasa, nace el churrasco.", order: 5 },
  ];
  for (const v of videos) {
    await db.videoShowcase.upsert({
      where: { id: `seed-video-${v.order}` },
      update: { ...v },
      create: { id: `seed-video-${v.order}`, ...v },
    });
  }
  console.log(`  ✓ ${videos.length} videos`);

  // ---------- SiteSetting ----------
  const settings = [
    { key: "restaurant_name", value: "Fogo de Chão" },
    { key: "tagline", value: "Rodizio Brasileño" },
    { key: "city", value: "Santa Cruz de la Sierra" },
    { key: "country", value: "Bolivia" },
    { key: "address", value: "Boulevard Gastronómico, Centro Comercial Ventura Mall, Av. 4to Anillo esq. Av. San Martín, Santa Cruz de la Sierra, Bolivia" },
    { key: "map_query", value: "Fogo de Chão Santa Cruz de la Sierra Ventura Mall Boulevard Gastronómico" },
    { key: "phone", value: "+591 3 333 4444" },
    { key: "whatsapp", value: "+591 700 00000" },
    { key: "email", value: "reservas@fogodechao.bo" },
    { key: "instagram", value: "https://www.instagram.com/fogodechao.bo/?hl=es" },
    { key: "facebook", value: "https://www.facebook.com/fogodechaobolivia" },
    { key: "hours_lunch", value: "Martes – Domingo · 11:30 – 14:30" },
    { key: "hours_dinner", value: "Martes – Domingo · 19:00 – 22:00" },
    { key: "hours_bar", value: "Todas las noches · 18:00 – 00:00" },
    { key: "hours_monday", value: "Cerrado" },
    { key: "hero_headline", value: "Fogo de Chão" },
    { key: "hero_sub", value: "El ritual del fuego. El arte del churrasco." },
    { key: "hero_desc", value: "Rodizio brasileño en el corazón de Santa Cruz de la Sierra. Cortes premium tallados al momento por gaúchos, brasas vivas, hospitalidad sin límites." },
    { key: "about_heading", value: "Del sur de Brasil al corazón de Bolivia" },
    { key: "google_rating", value: "4.8" },
    { key: "facebook_rating", value: "4.7" },
    { key: "happy_customers", value: "+10k" },
    { key: "admin_username", value: "Username123!" },
    { key: "admin_password", value: "Password123!" },
  ];
  for (const s of settings) {
    await db.siteSetting.upsert({
      where: { key: s.key },
      update: { value: s.value },
      create: { ...s },
    });
  }
  console.log(`  ✓ ${settings.length} site settings`);

  console.log("✅ Seed complete.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await db.$disconnect();
  });
