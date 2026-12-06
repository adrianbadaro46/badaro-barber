export type ServiceIcon = "scissors" | "fade" | "beard" | "combo" | "eyebrow" | "hairline" | "pigment" | "lights" | "platinum";
export type SocialIcon = "instagram" | "whatsapp" | "maps";

export interface NavItem {
  readonly label: string;
  readonly href: string;
}

export interface Service {
  readonly id: string;
  readonly name: string;
  readonly description: string;
  readonly price: number;
  readonly durationMinutes: number;
  readonly icon: ServiceIcon;
  readonly featured?: boolean;
  readonly priceLabel?: string;
}

export interface GalleryItem {
  readonly id: string;
  readonly src: string;
  readonly alt: string;
  readonly title: string;
  readonly tag: string;
  readonly width: number;
  readonly height: number;
  readonly credit: string;
}

export interface SocialLink {
  readonly label: string;
  readonly href: string;
  readonly icon: SocialIcon;
  readonly description: string;
}

const DEMO_MAP_QUERY = "Rua João Fernandes De Brito, 93 - Rafael De Biage, Lavínia - UF";
export const WHATSAPP_NUMBER = "5518988153082";
export const WHATSAPP_MESSAGE =
  "Olá! Vim pelo site da Badaro Barber e quero agendar um horário.";
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;
export const siteConfig = {
  name: "Badaro Barber",
  shortName: "Badaro",
  monogram: "BB",
  tagline: "Corte preciso. Atitude sem desculpas.",
  description:
    "Barbearia urbana com cortes de precisão, barba na régua e atendimento de verdade. Agende seu horário na Badaro Barber.",
  url:
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ??
    "https://badaro-barber.example.com",
  locale: "pt_BR",
  timezone: "America/Sao_Paulo",
  themeColor: "#FFD400",
  isDemo: false,
  colors: {
    brand: "#FFD400",
    ink: "#080808",
    paper: "#FFFFFF",
  },
  nav: [
    { label: "Sobre", href: "#sobre" },
    { label: "Serviços", href: "#servicos" },
    { label: "Galeria", href: "#galeria" },
    { label: "Localização", href: "#localizacao" },
    { label: "Contato", href: "#contato" },
  ] satisfies readonly NavItem[],
  whatsapp: {
    number: WHATSAPP_NUMBER,
    display: "(18) 98815-3082",
    message: WHATSAPP_MESSAGE,
    url: WHATSAPP_URL,
  },
  instagram: {
    handle: "@badaro_ofc",
    url: "https://www.instagram.com/badaro_ofc/",
  },
  address: {
    label: "Endereço",
    street: "Rua João Fernandes De Brito, 93",
    district: "Rafael De Biage",
    city: "Lavínia",
    state: "UF",
    postalCode: "16850-152",
    reference: "Em frente o Cras.",
    lines: [
      "Rua João Fernandes De Brito, 93 — Rafael De Biage",
      "Lavínia · UF · 16850-152",
    ],
    mapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(DEMO_MAP_QUERY)}`,
    mapsEmbedUrl: `https://www.google.com/maps?q=${encodeURIComponent(DEMO_MAP_QUERY)}&z=15&output=embed`,
  },
  hours: [
    { label: "Segunda a sexta", value: "08h — 18h" },
    { label: "Sábado", value: "08h — 18h" },
    { label: "Domingo", value: "Fechado" },
  ],
  services: [
    {
      id: "corte",
      name: "Corte Social",
      description:
        "Leitura de rosto, tesoura e máquina em harmonia. Um corte que funciona no espelho e na rua.",
      price: 25,
      durationMinutes: 40,
      icon: "scissors",
    },
    {
      id: "fade",
      name: "Degradê (Fade)",
      description:
        "Transição limpa do zero ao topo, com acabamento na régua e atenção a cada detalhe.",
      price: 30,
      durationMinutes: 50,
      icon: "fade",
    },
    {
      id: "barba",
      name: "Barba",
      description:
        "Toalha quente, navalha e desenho sob medida para o formato do seu rosto.",
      price: 20,
      durationMinutes: 30,
      icon: "beard",
    },
    {
      id: "corte-barba",
      name: "Corte + Barba",
      description:
        "O pacote completo para sair pronto. Corte, barba e acabamento no mesmo ritual.",
      price: 45,
      durationMinutes: 75,
      icon: "combo",
    },
    {
      id: "sobrancelha",
      name: "Sobrancelha",
      description:
        "Alinhamento discreto na navalha, sem exageros, respeitando o formato natural.",
      price: 5,
      durationMinutes: 15,
      icon: "eyebrow",
    },
    {
      id: "pezinho",
      name: "Pezinho",
      description:
        "Acabamento rápido para manter o contorno do corte sempre alinhado.",
      price: 10,
      durationMinutes: 10,
      icon: "hairline",
    },
    {
      id: "pigmentacao",
      name: "Pigmentação",
      description:
        "Realce de contornos e preenchimento para um visual mais marcado e definido.",
      price: 15,
      durationMinutes: 20,
      icon: "pigment",
    },
    {
      id: "luzes",
      name: "Luzes",
      description:
        "Ilumine o visual com mechas na medida certa, com acabamento natural e moderno.",
      price: 90,
      durationMinutes: 90,
      icon: "lights",
    },
    {
      id: "platinado",
      name: "Platinado",
      description:
        "Visual marcante com descoloração e acabamento profissional para um platinado de respeito.",
      price: 100,
      durationMinutes: 120,
      icon: "platinum",
    },
    {
      id: "plano-mensal-corte",
      name: "Plano Mensal",
      description:
        "Apenas corte, durante o mês inteiro. Praticidade e estilo sempre em dia com valor fixo.",
      price: 100,
      durationMinutes: 40,
      icon: "scissors",
      featured: true,
      priceLabel: "Por mês · apenas corte",
    },
  ] satisfies readonly Service[],
  gallery: [
    {
      id: "buzz-cut",
      src: "/images/image-fade-1.jpeg",
      alt: "Buzz cut com barba desenhada.",
      title: "Buzz cut",
      tag: "Acabamento",
      width: 1200,
      height: 1800,
      credit: "Badaro Barber",
    },
    {
      id: "back-fade",
      src: "/images/image-fade-2.jpeg",
      alt: "Degradê texturizado visto de costas.",
      title: "Fade texturizado",
      tag: "Degradê",
      width: 1200,
      height: 1800,
      credit: "Badaro Barber",
    },
    {
      id: "textured-beard",
      src: "/images/image-fade-3.jpeg",
      alt: "Corte com barba alinhada e textura no topo.",
      title: "Textura & barba",
      tag: "Corte + Barba",
      width: 1200,
      height: 800,
      credit: "Badaro Barber",
    },
    {
      id: "side-profile",
      src: "/images/image-fade-4.jpeg",
      alt: "Perfil com corte moderno e barba.",
      title: "Perfil na régua",
      tag: "Fade",
      width: 1200,
      height: 1800,
      credit: "Badaro Barber",
    },
    {
      id: "modern-cut",
      src: "/images/image-fade-5.jpeg",
      alt: "Corte masculino moderno.",
      title: "Moderno & limpo",
      tag: "Corte",
      width: 1200,
      height: 1800,
      credit: "Badaro Barber",
    },
    {
      id: "razor-shave",
      src: "/images/image-fade-6.jpeg",
      alt: "Barbear tradicional com navalha.",
      title: "Barbear tradicional",
      tag: "Barba",
      width: 1200,
      height: 1800,
      credit: "Badaro Barber",
    },
    {
      id: "razor-fade",
      src: "/images/image-fade-8.jpeg",
      alt: "Acabamento de degradê com navalha.",
      title: "Acabamento na navalha",
      tag: "Detalhe",
      width: 1200,
      height: 800,
      credit: "Badaro Barber",
    },
  ] satisfies readonly GalleryItem[],
  images: {
    hero: {
      src: "/images/image-fade-7.jpeg",
      alt: "Homem com degradê moderno e barba desenhada.",
      width: 1200,
      height: 1800,
      credit: "Badaro Barber",
    },
    aboutMain: {
      src: "/images/image-fade-9.jpeg",
      alt: "Interior da barbearia Badaro Barber.",
      width: 1800,
      height: 1200,
      credit: "Badaro Barber",
    },
    aboutSecondary: {
      src: "/images/image-fade-9.jpeg",
      alt: "Barbeiro trabalhando na Badaro Barber.",
      width: 1200,
      height: 1800,
      credit: "Badaro Barber",
    },
  },
  socials: [
    {
      label: "Instagram",
      href: "https://www.instagram.com/badaro_ofc/",
      icon: "instagram",
      description: "Bastidores, cortes e novidades",
    },
    {
      label: "WhatsApp",
      href: WHATSAPP_URL,
      icon: "whatsapp",
      description: "Agende seu horário",
    },
    {
      label: "Google Maps",
      href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(DEMO_MAP_QUERY)}`,
      icon: "maps",
      description: "Veja como chegar",
    },
  ] satisfies readonly SocialLink[],
} as const;

export type SiteConfig = typeof siteConfig;
