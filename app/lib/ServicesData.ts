export type Service = {
  id: string;
  title: string;
  description: string;
  illustration: string;
  layout?: "wide" | "tall";
  featured?: boolean;
  /** Página del servicio; si no tiene, la tarjeta no es enlace. */
  href?: string;
};

export const ServicesData: Service[] = [
  {
    id: "desarrollo-web",
    title: "Desarrollo web",
    description: "Creamos sitios y aplicaciones web a la medida, rápidos, responsivos y preparados para crecer con tu negocio.",
    illustration: "web",
    layout: "wide",
    href: "/servicios/desarrollo-web"
  },
  {
    id: "diseno-ux-ui",
    title: "Diseño UX/UI",
    description: "Diseñamos experiencias claras e intuitivas para que cada interacción se sienta natural y conecte con tus usuarios.",
    illustration: "design",
    href: "/servicios/diseno-ux-ui"
  },

  {
    id: "videojuegos",
    title: "Videojuegos",
    description: "Desarrollamos videojuegos móviles desde la idea hasta su publicación en Google Play y App Store.",
    illustration: "game",
    href: "/servicios/videojuegos"
  },
  {
    id: "realidades-mixtas",
    title: "Realidades mixtas",
    description: "Unimos experiencias físicas y digitales con soluciones inmersivas de realidad aumentada y virtual.",
    illustration: "mixed",
    layout: "wide",
    featured: true,
    href: "/servicios/realidades-mixtas"
  }
]