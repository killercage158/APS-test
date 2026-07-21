export interface FooterLink {
  text: string;
  href: string;
}

export interface FooterGroup {
  heading: string;
  links: FooterLink[];
}

export const FOOTER_COLUMN_1: FooterGroup[] = [
  {
    heading: "Plan & Book",
    links: [
      { text: "Prices", href: "/prices-and-quotes" },
      { text: "Book", href: "/booking/new" },
      { text: "Container Tracking", href: "/tracking/" },
      { text: "Vessel Schedules", href: "/schedules/#vesselSchedules" },
    ],
  },
  {
    heading: "Help",
    links: [
      { text: "Local Offices & Information", href: "/local-information" },
      { text: "Support", href: "/support" },
      { text: "Contact Us", href: "/contact" },
    ],
  },
];

export const FOOTER_LOGISTICS_SERVICES: FooterGroup = {
  heading: "Logistics Services",
  links: [
    { text: "Ocean Transport", href: "/transportation-services/ocean-transport" },
    { text: "Maersk Customs Services", href: "/supply-chain-logistics/customs-services" },
    { text: "Inland Transport", href: "/transportation-services/inland-services" },
    { text: "Lead Logistics", href: "/supply-chain-logistics/lead-logistics" },
    { text: "Warehousing", href: "/supply-chain-logistics/warehousing-and-distribution" },
    { text: "Air Freight", href: "/transportation-services/air-freight" },
    { text: "E-Commerce Logistics", href: "/supply-chain-logistics/e-commerce-logistics" },
    { text: "Less-than-Container Load (LCL)", href: "/transportation-services/lcl" },
    { text: "Cold Chain Logistics", href: "/supply-chain-logistics/cold-chain-logistics" },
    { text: "Maersk Project Logistics", href: "/supply-chain-logistics/project-logistics" },
    { text: "Depot", href: "/supply-chain-logistics/depot" },
    { text: "Cold Storage", href: "/supply-chain-logistics/cold-chain-logistics/cold-storage" },
    { text: "Maersk Ground Freight Transport", href: "/transportation-services/inland-services/ground-freight" },
    { text: "Decarbonising Logistics", href: "/sustainability/our-solutions" },
    { text: "Value Protect", href: "/transportation-services/value-protect" },
    { text: "View all", href: "/logistics-solutions" },
  ],
};

export const FOOTER_COLUMN_3: FooterGroup[] = [
  {
    heading: "Resources",
    links: [
      { text: "News & Advisories", href: "/news" },
      { text: "Industry Sectors", href: "/industry-sectors" },
      { text: "Insights", href: "/insights" },
      { text: "Logistics Explained", href: "/logistics-explained" },
    ],
  },
  {
    heading: "Quick Links",
    links: [
      { text: "MyFinance", href: "/digital-services/myfinance" },
      { text: "Maersk App", href: "/digital-services/maersk-app" },
      { text: "Data Integrations", href: "/digital-services/data-integrations" },
      { text: "Captain Peter", href: "/digital-services/captain-peter" },
      { text: "Emissions Studio", href: "/digital-services/emissions-studio" },
    ],
  },
];

export const FOOTER_ABOUT: FooterGroup = {
  heading: "About",
  links: [
    { text: "Careers", href: "/careers" },
    { text: "About Us", href: "/about" },
    { text: "Investors", href: "https://investor.maersk.com/" },
    { text: "Procurement", href: "/procurement" },
    { text: "Container Sales", href: "https://maerskcontainersales.com" },
    { text: "Press", href: "/press" },
    { text: "Sustainability", href: "/sustainability" },
    { text: "Accessibility", href: "/about/accessibility" },
    { text: "Maersk Growth", href: "/growth" },
  ],
};

export const SOCIAL_LINKS = [
  { text: "LinkedIn", href: "https://www.linkedin.com/company/maersk-group/" },
  { text: "Facebook", href: "https://www.facebook.com/Maersk" },
  { text: "YouTube", href: "https://www.youtube.com/@maersk" },
  { text: "X", href: "https://x.com/intent/user" },
  { text: "Instagram", href: "https://www.instagram.com/maersk_official/" },
];

export const LEGAL_LINKS: FooterLink[] = [
  { text: "Terms & conditions", href: "https://terms.maersk.com/" },
  { text: "Whistleblower", href: "/whistleblower" },
  { text: "Data Privacy Notification", href: "https://terms.maersk.com/privacy" },
  { text: "Cookie policy", href: "https://terms.maersk.com/cookies" },
  { text: "Cookie preferences", href: "/cookie-policy" },
  { text: "Brand protection", href: "/brand-protection" },
  { text: "Unsolicited Submissions Policy", href: "https://terms.maersk.com/unsolicited-submissions-policy" },
];
