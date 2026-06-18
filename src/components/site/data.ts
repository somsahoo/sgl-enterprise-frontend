import {
  Home,
  Plug,
  BatteryCharging,
  Layers,
  Droplets,
  Lightbulb,
  Cpu,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import sgl1 from "@/assets/sgl1.jpeg.asset.json";
import sgl2 from "@/assets/sgl2.jpeg.asset.json";
import sgl3 from "@/assets/sgl3.jpeg.asset.json";
import sgl4 from "@/assets/sgl4.jpeg.asset.json";
import sgl5 from "@/assets/sgl5.jpeg.asset.json";
import sgl6 from "@/assets/sgl6.jpeg.asset.json";
import sgl7 from "@/assets/sgl7.jpeg.asset.json";

export const IMAGES = { sgl1, sgl2, sgl3, sgl4, sgl5, sgl6, sgl7 };

export type Service = { icon: LucideIcon; title: string; desc: string };
export const SERVICES: Service[] = [
  {
    icon: Home,
    title: "Rooftop Solar Systems",
    desc: "Turn your rooftop into a power plant with engineered residential & commercial rooftop arrays.",
  },
  {
    icon: Plug,
    title: "On-Grid Solar Systems",
    desc: "Net-metered grid-tied systems that slash bills and feed surplus power back to the DISCOM.",
  },
  {
    icon: BatteryCharging,
    title: "Off-Grid Solar Systems",
    desc: "Battery-backed standalone systems for villages, farms and remote sites with no grid.",
  },
  {
    icon: Layers,
    title: "Hybrid Solar Solutions",
    desc: "Best of both worlds — grid-tied savings with battery backup for uninterrupted power.",
  },
  {
    icon: Droplets,
    title: "Solar Water Pumps",
    desc: "DC/AC solar pumps for irrigation, drinking water and livestock under PM-KUSUM compliance.",
  },
  {
    icon: Lightbulb,
    title: "Solar Street Lights",
    desc: "All-in-one LED solar street lights for villages, panchayats, campuses and highways.",
  },
  {
    icon: Cpu,
    title: "Solar Inverters & Batteries",
    desc: "Authorised dealer for ABB, Luminous, Microtek, UTL and tubular Li-ion battery banks.",
  },
  {
    icon: Wrench,
    title: "Solar Maintenance (AMC)",
    desc: "Annual maintenance, panel cleaning, inverter diagnostics and 24×7 service support.",
  },
];

export const PROJECTS = [
  {
    category: "Residential",
    title: "Rooftop Solar Water Heater",
    location: "Bhubaneswar",
    capacity: "200 LPD",
    image: IMAGES.sgl1.url,
    desc: "Hybrid flat-plate + ETC system installed for a 4-BHK villa with year-round hot water.",
  },
  {
    category: "Commercial",
    title: "On-Grid Rooftop Plant",
    location: "Cuttack",
    capacity: "25 kWp",
    image: IMAGES.sgl6.url,
    desc: "Net-metered grid-tie installation cutting monthly bills by 92% for a retail showroom.",
  },
  {
    category: "Industrial",
    title: "Industrial ABB Inverter Plant",
    location: "Khordha",
    capacity: "50 kW",
    image: IMAGES.sgl4.url,
    desc: "ABB string-inverter based three-phase plant commissioned for an MSME unit.",
  },
  {
    category: "Agricultural",
    title: "Solar Water Pump",
    location: "Mayurbhanj",
    capacity: "5 HP",
    image: IMAGES.sgl5.url,
    desc: "Off-grid solar pump irrigating 4 acres of vegetable cultivation under KUSUM scheme.",
  },
  {
    category: "Community",
    title: "Elevated Water Tank Solar Pump",
    location: "Keonjhar",
    capacity: "3 HP",
    image: IMAGES.sgl3.url,
    desc: "Solar-powered overhead water tank serving a tribal hamlet with safe drinking water.",
  },
  {
    category: "Residential",
    title: "ETC Solar Water Heater",
    location: "Bhubaneswar",
    capacity: "150 LPD",
    image: IMAGES.sgl7.url,
    desc: "Evacuated tube collector hot water system for a multi-family residence.",
  },
];

export const WHY_US = [
  "Expert in-house engineering team",
  "Customized solar solutions",
  "End-to-end turnkey installation",
  "Tier-1 quality products only",
  "Competitive transparent pricing",
  "Fast service & support response",
  "Long-term system reliability",
  "Customer satisfaction first",
];

export const PROCESS = [
  {
    step: "01",
    title: "Consultation",
    desc: "Free expert call to understand load, roof area and goals.",
  },
  {
    step: "02",
    title: "Site Survey",
    desc: "On-site survey, shadow analysis and structural feasibility.",
  },
  {
    step: "03",
    title: "System Design",
    desc: "Custom solar design with simulations and ROI report.",
  },
  {
    step: "04",
    title: "Quotation",
    desc: "Transparent itemised quote with subsidy & financing options.",
  },
  {
    step: "05",
    title: "Installation",
    desc: "Certified crew installs, commissions and tests the system.",
  },
  {
    step: "06",
    title: "Support & AMC",
    desc: "Monitoring, maintenance and 24×7 service for years to come.",
  },
];

export const FAQS = [
  {
    q: "How much does a rooftop solar system cost in Odisha?",
    a: "For a 3kW residential on-grid system, prices typically range between ₹1.8–2.4 lakh before central/state subsidies. Industrial and hybrid systems are quoted per site after survey.",
  },
  {
    q: "Am I eligible for the PM Surya Ghar subsidy?",
    a: "Yes — most residential consumers in Odisha qualify for the central PM Surya Ghar subsidy of up to ₹78,000. We handle the entire subsidy application end-to-end.",
  },
  {
    q: "How long does installation take?",
    a: "A typical 3–5 kW rooftop installation takes 2–4 working days after material delivery. Net-metering approval from TPCODL/TPNODL adds 2–4 weeks.",
  },
  {
    q: "What is the lifespan of solar panels?",
    a: "Quality Tier-1 panels carry a 25-year linear performance warranty and typically generate power for 30+ years with proper maintenance.",
  },
  {
    q: "Do solar systems work during power cuts?",
    a: "On-grid systems shut down for safety. If you need backup, choose a hybrid or off-grid system with battery storage — we'll recommend the right fit.",
  },
  {
    q: "How much can I save monthly?",
    a: "Most of our residential customers see 80–95% reduction in their monthly electricity bills. ROI typically falls between 4 and 6 years.",
  },
  {
    q: "Do you provide AMC and maintenance?",
    a: "Yes. We offer annual maintenance contracts that include quarterly panel cleaning, inverter health checks and priority service support.",
  },
  {
    q: "Which areas of Odisha do you serve?",
    a: "We serve Bhubaneswar, Cuttack, Puri, Khordha, Jajpur, Keonjhar, Mayurbhanj, Balasore, Ganjam and most districts across Odisha.",
  },
  {
    q: "What brands of panels and inverters do you use?",
    a: "We work with Tier-1 brands such as Waaree, Adani, Vikram, ABB, Luminous, Microtek, UTL and Solar Hitech for water heaters.",
  },
  {
    q: "Can you finance my solar project?",
    a: "Yes, we partner with leading banks and NBFCs for solar loans with low-interest EMIs for both residential and commercial projects.",
  },
];
