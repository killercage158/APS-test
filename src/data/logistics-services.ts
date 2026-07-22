export interface ServiceCardMeta {
  href: string;
  icon: string;
}

export const SERVICE_CARDS: ServiceCardMeta[] = [
  { href: "/transportation-services/maersk-spot", icon: "maersk-spot-illustration_3-1.svg" },
  { href: "/transportation-services/ocean-transport/contract", icon: "contract.svg" },
  { href: "/onlinequote/#/standard", icon: "shipping-quote-with-add-ons.svg" },
  { href: "/transportation-services/go", icon: "maersk-go.svg" },
  { href: "/transportation-services/inland-services", icon: "inland-price-lookup_v2.svg" },
  { href: "/transportation-services/air-freight", icon: "air-freight_v1.svg" },
  { href: "/transportation-services/ground-freight/services", icon: "truckload-transportation.svg" },
  { href: "/transportation-services/lcl", icon: "lcl_v1.svg" },
  { href: "/transportation-services/ocean-transport/maersk-delivery-guarantee", icon: "maersk-delivery-guarantee.svg" },
  { href: "/transportation-services/ocean-transport/freetime-extension", icon: "freetime-extension.svg" },
  { href: "/industry-sectors/special-cargo", icon: "oversized-cargo-quotes_v2-01.svg" },
  { href: "/transportation-services/eco-delivery/ocean", icon: "eco-delivery-ocean_v2.svg" },
  { href: "/transportation-services/eco-delivery/air", icon: "eco-delivery-air.svg" },
  { href: "/transportation-services/ocean-transport/flex-route", icon: "flex-route.svg" },
  { href: "/transportation-services/ocean-transport/maersk-accelerate", icon: "maersk-accelerate.svg" },
  { href: "/transportation-services/ocean-transport/verified-gross-mass", icon: "vgm.svg" },
  { href: "/transportation-services/ocean-transport/premium-quality-containers", icon: "p-q-c.svg" },
  { href: "/digital-services/captain-peter", icon: "captain-peter-01.svg" },
  { href: "/transportation-services/inland-services/intercontinental-rail", icon: "intercontinental-rail.svg" },
  { href: "/transportation-services/ocean-transport/garments-on-hangers", icon: "garments-on-hanger.svg" },
];

export const SERVICE_CATEGORY_START_INDEXES = [0, 6, 10, 14, 17];
