/**
 * Fogo de Chão Bolivia — Site Data
 * Curated content & premium imagery sourced from web/social media research.
 */

export const RESTAURANT = {
  name: "Fogo de Chão",
  tagline: "Rodizio Brasileño",
  city: "Santa Cruz de la Sierra",
  country: "Bolivia",
  address: "4to Anillo San Martín, Santa Cruz de la Sierra, Bolivia",
  phone: "+591 3 333 4444",
  whatsapp: "+591 700 00000",
  email: "reservas@fogodechao.bo",
  instagram: "https://www.instagram.com/fogodechao.bo/?hl=es",
  facebook: "https://www.facebook.com/fogodechaobolivia",
  hours: [
    { label: "Almuerzo Rodizio", time: "Martes – Domingo · 11:30 – 14:30" },
    { label: "Cena Rodizio", time: "Martes – Domingo · 19:00 – 22:00" },
    { label: "Bar Lounge", time: "Todas las noches · 18:00 – 00:00" },
    { label: "Lunes", time: "Cerrado" },
  ],
};

/** Hero & feature imagery (stable OSS-hosted). */
export const IMAGES = {
  hero: "https://sfile.chatglm.cn/images-ppt/ede9bacfbea2.png",
  heroAlt: "https://sfile.chatglm.cn/images-ppt/95ac2ce2f71e.jpg",
  about: "https://sfile.chatglm.cn/images-ppt/0f868a5c76cb.jpg",
  aboutSecondary: "https://sfile.chatglm.cn/images-ppt/c4c2ee8a75a1.jpg",
  experience: "https://sfile.chatglm.cn/images-ppt/563b543c65a6.jpg",
  marketTable: "https://sfile.chatglm.cn/images-ppt/9cc31338d289.jpg",
  reservation: "https://sfile.chatglm.cn/images-ppt/8c7686c5eea2.jpg",
  fire: "https://sfile.chatglm.cn/images-ppt/dd4d416ae992.jpg",
  texture: "https://sfile.chatglm.cn/images-ppt/67899f7e452b.jpg",
};

/** Signature meat cuts — the rodizio experience. */
export const MEAT_CUTS = [
  {
    name: "Picanha",
    origin: "Corte Principal",
    desc: "La corona del churrasco. Tapita de lomo con capa de grasa dorada al fuego, la firma inconfundible de la casa.",
    img: "https://sfile.chatglm.cn/images-ppt/563b543c65a6.jpg",
  },
  {
    name: "Fraldinha",
    origin: "Sur de Brasil",
    desc: "Bife de vacío con veteado intenso. Marmoleo profundo, sabor robusto, ternura excepcional.",
    img: "https://sfile.chatglm.cn/images-ppt/8e495791664b.jpg",
  },
  {
    name: "Costela",
    origin: "Río Grande do Sul",
    desc: "Costillar curado lentamente sobre brasas por doce horas. Se desprende del hueso, ahumado y tierno.",
    img: "https://sfile.chatglm.cn/images-ppt/6cf5ab0648a3.jpg",
  },
  {
    name: "Alcatra",
    origin: "Tradición Gaúcha",
    desc: "Lomo redondo asado entero en espada, cortado en rebanadas rosadas con sal marina de flor.",
    img: "https://sfile.chatglm.cn/images-ppt/891e44021b9b.jpg",
  },
  {
    name: "Linguiça",
    origin: "Receta Artesanal",
    desc: "Chorizo brasileño adobado con ajo y vino, flameado hasta que la piel chisporrotea.",
    img: "https://sfile.chatglm.cn/images-ppt/afbc9024c2f3.jpg",
  },
  {
    name: "Cordeiro",
    origin: "Cordero del Altiplano",
    desc: "Chuletas de cordero marinadas con hierbas del huerto, brasas vivas, hueso tostado.",
    img: "https://sfile.chatglm.cn/images-ppt/26c0f02962b8.jpg",
  },
];

/** Gallery grid — social-media inspired visuals. */
export const GALLERY = [
  { src: "https://sfile.chatglm.cn/images-ppt/566f495aef6b.jpg", span: "tall", tag: "Rodizio" },
  { src: "https://sfile.chatglm.cn/images-ppt/dd4d416ae992.jpg", span: "wide", tag: "Fuego" },
  { src: "https://sfile.chatglm.cn/images-ppt/c4c2ee8a75a1.jpg", span: "normal", tag: "Gaúcho" },
  { src: "https://sfile.chatglm.cn/images-ppt/9cc31338d289.jpg", span: "normal", tag: "Market Table" },
  { src: "https://sfile.chatglm.cn/images-ppt/1ef611142ba7.jpg", span: "wide", tag: "Salón" },
  { src: "https://sfile.chatglm.cn/images-ppt/300636f88d31.jpg", span: "normal", tag: "Cava" },
  { src: "https://sfile.chatglm.cn/images-ppt/62868e80e2cc.jpg", span: "tall", tag: "Carving" },
  { src: "https://sfile.chatglm.cn/images-ppt/b39e809c1836.jpeg", span: "normal", tag: "Parrilla" },
  { src: "https://sfile.chatglm.cn/images-ppt/158363b4542d.jpg", span: "wide", tag: "Cena" },
  { src: "https://sfile.chatglm.cn/images-ppt/37bef304ea82.jpg", span: "normal", tag: "Brasas" },
];

/** Experience steps. */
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

/** Market table items. */
export const MARKET_TABLE = [
  "Ensaladas frescas de la huerta",
  "Quesos curados & embutidos",
  "Feijoada tradicional",
  "Moqueca bahiana",
  "Pan de queso brasileño",
  "Vegetales a la parrilla",
  "Salsas chimichurri & vinagretas",
  "Frutas tropicales de temporada",
];

/** Testimonials. */
export const TESTIMONIALS = [
  {
    quote:
      "La mejor experiencia de carnes que he vivido en Bolivia. La picanha se deshace en la boca y el servicio gaúcho es impecable.",
    name: "Carolina Suárez",
    role: "Foodie · Santa Cruz",
    rating: 5,
  },
  {
    quote:
      "Un viaje a Brasil sin salir de Santa Cruz. El ambiente es cálido, elegante y el desfile de cortes no termina nunca. Inolvidable.",
    name: "Roberto Méndez",
    role: "Crítico gastronómico",
    rating: 5,
  },
  {
    quote:
      "Celebramos un aniversario y superó toda expectativa. La Market Table por sí sola ya vale la pena. Volveremos sin duda.",
    name: "Valentina Roca",
    role: "Cliente frecuente",
    rating: 5,
  },
];

/** Rodizio pricing tiers. */
export const PRICING = [
  {
    name: "Almuerzo Rodizio",
    price: "Bs 245",
    per: "por persona",
    hours: "Martes a Viernes · 11:30 – 14:30",
    features: [
      "Cortes premium ilimitados",
      "Acceso completo a la Market Table",
      "Guarniciones tradicionales",
      "Pan de queso brasileño",
    ],
    featured: false,
  },
  {
    name: "Cena Rodizio",
    price: "Bs 320",
    per: "por persona",
    hours: "Todas las noches · 19:00 – 22:00",
    features: [
      "Cortes premium ilimitados",
      "Market Table gourmet completa",
      "Selección de cortes especiales del chef",
      "Postre de la casa incluido",
      "Sommelier a disposición",
    ],
    featured: true,
  },
  {
    name: "Market Table",
    price: "Bs 120",
    per: "por persona",
    hours: "Todos los días",
    features: [
      "Acceso completo a la Market Table",
      "Sin servicio de carnes",
      "Ideal para acompañantes",
      "Bebidas a parte",
    ],
    featured: false,
  },
];
