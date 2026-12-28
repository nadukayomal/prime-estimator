export interface ServiceItem {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  image: string;
  deliverables: string[];
  idealFor: string;
}

export const COMPANY = {
  name: "Prime Estimator",
  tagline: "Accurate Estimates | Smarter Builds",
  slogan: "Your vision. Our estimation.",
  vision:
    "To be a trusted estimating and quantity surveying partner in Sri Lanka and abroad, helping every client build with confidence and cost clarity.",
  mission:
    "To deliver accurate, timely and transparent cost estimates, BOQs and QS services that help homeowners and construction professionals plan smarter, control costs and reduce waste, through professional and friendly service.",
  email: "info@primeestimator.com",
  whatsappDisplay: "+94 77 000 0000",
  whatsappHref: "https://wa.me/94770000000",
  location: "Sri Lanka & Worldwide",
};

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Products & Services", href: "/services" },
  { label: "Contact Us", href: "/contact" },
];

export const ABOUT_PARAGRAPHS = [
  "Every building begins with a dream, and soon after comes the question: 'What will it cost?'",
  "Prime Estimator exists to answer that clearly, before the first brick is laid. We turn house plans into detailed cost estimates, Bills of Quantities and quantity take-offs, so you can see where your money is going and make decisions with confidence.",
  "We provide Quantity Surveying services for homeowners and construction projects of all scales, locally and internationally. Whether you're planning your first home or pricing a larger build, we give your project the same careful attention: accurate figures, on-time delivery and friendly, professional service.",
];

export const SERVICES: ServiceItem[] = [
  {
    id: "house-cost-estimation",
    title: "House Cost Estimation",
    shortDescription: "Cost estimates for new homes",
    fullDescription:
      "Comprehensive pre-construction cost breakdowns tailored from your architectural drawings. Know your total budget, stage-by-stage cash flow, and finishing allowances before breaking ground.",
    image: "/assets/services_component/House Cost Estimation.jpeg",
    deliverables: [
      "Elemental cost breakdown (substructure to finishes)",
      "Stage-wise budget & cash-flow schedule",
      "Material vs. labour cost split",
      "Value-engineering & cost-saving options",
    ],
    idealFor: "Homeowners, families building a new home, and residential architects",
  },
  {
    id: "boq-quantity-takeoff",
    title: "BOQ & Quantity Take-off",
    shortDescription: "Detailed Bills of Quantities and material quantities",
    fullDescription:
      "Standardized, trade-by-trade Bills of Quantities and exact material schedules measured directly from your plans so you can obtain fair contractor quotes and eliminate material waste.",
    image: "/assets/services_component/BOQ & Quantity Take-off.jpeg",
    deliverables: [
      "Complete trade-by-trade Bill of Quantities (BOQ)",
      "Exact material take-off (cement, steel, blocks, finishes)",
      "Tender-ready pricing schedules for contractor comparison",
      "Clear measurement notes & assumptions",
    ],
    idealFor: "Homeowners tendering to builders, contractors, and developers",
  },
  {
    id: "qs-services",
    title: "QS Services",
    shortDescription: "Quantity surveying for construction projects",
    fullDescription:
      "End-to-end commercial and cost management support throughout your project lifecycle—from tender evaluation and interim valuations to variation assessments and final account settlement.",
    image: "/assets/services_component/QS Services.jpeg",
    deliverables: [
      "Tender evaluation & contractor bid comparison",
      "Interim payment certificate (IPC) & progress valuations",
      "Variation & change-order cost assessments",
      "Final account preparation & cost reconciliation",
    ],
    idealFor: "Residential developments, commercial builds, and construction firms",
  },
  {
    id: "local-international-projects",
    title: "Local & International Projects",
    shortDescription: "Projects of all scales, worldwide",
    fullDescription:
      "Serving clients across Sri Lanka and overseas with localized rate libraries, international measurement standards, and seamless remote collaboration from drawing submission to final delivery.",
    image: "/assets/services_component/Local & International Projects.jpeg",
    deliverables: [
      "Sri Lankan & international measurement standards (SLS / NRM / CESMM)",
      "Region-specific labour & material rate benchmarking",
      "Multi-currency reporting & clear digital deliverables",
      "Dedicated online consultations across time zones",
    ],
    idealFor: "Overseas Sri Lankans, international contractors, and global consultants",
  },
];
