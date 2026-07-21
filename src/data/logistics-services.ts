export interface ServiceCard {
  title: string;
  description: string;
  href: string;
  icon: string;
}

export const SERVICE_CARDS: ServiceCard[] = [
  { title: "Maersk Spot", description: "Get fixed prices and guaranteed loading when booking your customers' shipments online.", href: "/transportation-services/maersk-spot", icon: "maersk-spot-illustration_3-1.svg" },
  { title: "Ocean Contract", description: "Transport your goods with stable rates, choice of allocation and assured space.", href: "/transportation-services/ocean-transport/contract", icon: "contract.svg" },
  { title: "Ocean quote request", description: "Get a freight quote for standard, oversized, and LCL shipments.", href: "/onlinequote/#/standard", icon: "shipping-quote-with-add-ons.svg" },
  { title: "Maersk Go", description: "Book and manage your own deliveries from door to door with a simple online platform.", href: "/transportation-services/go", icon: "maersk-go.svg" },
  { title: "Intermodal Transport Prices", description: "Find online rates for Inland Transportation of Full Container Loads.", href: "/transportation-services/inland-services", icon: "inland-price-lookup_v2.svg" },
  { title: "Air Freight", description: "Maersk Air Freight is a fast, reliable, and ideal service for supply chain challenges.", href: "/transportation-services/air-freight", icon: "air-freight_v1.svg" },
  { title: "Maersk Ground Freight", description: "Point-to-point non-containerised truck movements, from start to end.", href: "/transportation-services/ground-freight/services", icon: "truckload-transportation.svg" },
  { title: "Less-than-Container Load (LCL)", description: "Ship boxes and pallets via ocean with LCL. Book online and get prices instantly.", href: "/transportation-services/lcl", icon: "lcl_v1.svg" },
  { title: "Maersk Delivery Guarantee", description: "Guaranteed end-to-end delivery timelines across ocean, inland and customs.", href: "/transportation-services/ocean-transport/maersk-delivery-guarantee", icon: "maersk-delivery-guarantee.svg" },
  { title: "Freetime Extension", description: "Extend cargo hold days beyond the agreed freetime.", href: "/transportation-services/ocean-transport/freetime-extension", icon: "freetime-extension.svg" },
  { title: "Special Cargo", description: "Request a shipping quote for an ocean shipment exceeding the dimensions of our standard containers.", href: "/industry-sectors/special-cargo", icon: "oversized-cargo-quotes_v2-01.svg" },
  { title: "Maersk ECO Delivery Ocean", description: "Reduce greenhouse gas emissions by using lower GHG emissions fuels in our network.", href: "/transportation-services/eco-delivery/ocean", icon: "eco-delivery-ocean_v2.svg" },
  { title: "Maersk ECO Delivery Air", description: "Support SAF use within our partner airline network to reduce greenhouse gas emissions.", href: "/transportation-services/eco-delivery/air", icon: "eco-delivery-air.svg" },
  { title: "Maersk Flex Route", description: "Manage supply chain complexities with guaranteed destination changes.", href: "/transportation-services/ocean-transport/flex-route", icon: "flex-route.svg" },
  { title: "Maersk Accelerate", description: "A priority service, streamlining the cargo journey with express services.", href: "/transportation-services/ocean-transport/maersk-accelerate", icon: "maersk-accelerate.svg" },
  { title: "Verified Gross Mass", description: "Hassle-free weighing, data transmission before vessel loading.", href: "/transportation-services/ocean-transport/verified-gross-mass", icon: "vgm.svg" },
  { title: "Premium Quality Containers", description: "A premium container service for high-value goods.", href: "/transportation-services/ocean-transport/premium-quality-containers", icon: "p-q-c.svg" },
  { title: "Captain Peter™", description: "Access real-time data on your refrigerated cargo and its journey.", href: "/digital-services/captain-peter", icon: "captain-peter-01.svg" },
  { title: "Intercontinental Rail Transportation", description: "Efficient and reliable land connection between Asia and Europe via rail.", href: "/transportation-services/inland-services/intercontinental-rail", icon: "intercontinental-rail.svg" },
  { title: "Garments on Hangers", description: "Specialised containers with built in hanger systems.", href: "/transportation-services/ocean-transport/garments-on-hangers", icon: "garments-on-hanger.svg" },
];

export const SERVICE_CATEGORIES = [
  { label: "Transport", startIndex: 0 },
  { label: "Store", startIndex: 6 },
  { label: "Clear & Protect", startIndex: 10 },
  { label: "Logistics Management", startIndex: 14 },
  { label: "Solutions", startIndex: 17 },
];
