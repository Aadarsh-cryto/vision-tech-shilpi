import type { Service } from "@prisma/client";
import type { StaticImageData } from "next/image";
import plotLayoutImage from "@/public/solimage/Neon Plot Layout at Dusk.png";
import immersive3dImage from "@/public/solimage/3dmodel.png";
import realEstateWebsiteImage from "@/public/solimage/realestatewebsite.png";
import crmDashboardImage from "@/public/solimage/crm.jpg";
import whatsappBotImage from "@/public/solimage/wpbot.png";

export type SolutionCard = {
  slug: string;
  title: string;
  summary: string;
  description: string;
  image: StaticImageData;
  imageAlt: string;
  features: string[];
  benefit: string;
  ctaLabel: string;
};

const solutionCatalog: SolutionCard[] = [
  {
    slug: "interactive-plot-layouts",
    title: "Interactive Plot Layouts",
    summary: "Explore smart 2D maps and let every visitor find their place.",
    description: "Interactive property maps bring plot boundaries, location markers, land dimensions, and plot selection together in a clear project view.",
    image: plotLayoutImage,
    imageAlt: "Aerial property plot layout with marked boundaries, roads, and location markers",
    features: [
      "Interactive 2D plot maps.",
      "Plot boundaries and location markers.",
      "Property dimensions and plot details.",
      "Clear project and location visualization.",
    ],
    benefit: "Visitors can understand a property's layout and compare plot details before starting a conversation.",
    ctaLabel: "Discuss Your Project",
  },
  {
    slug: "immersive-3d-views",
    title: "Immersive 3D Views",
    summary: "Bring architecture to life with rich, realistic experiences.",
    description: "Realistic 3D property visualization helps customers explore architectural designs, building exteriors, layouts, and spaces before making a property decision.",
    image: immersive3dImage,
    imageAlt: "Three-dimensional architectural visualization of a modern home and its site plan",
    features: [
      "Realistic exterior visualization.",
      "Architectural design presentation.",
      "Spatial and layout visualization.",
      "A more immersive property exploration experience.",
    ],
    benefit: "Customers can build a clearer picture of a property's design and spaces before arranging a visit.",
    ctaLabel: "Explore 3D Solutions",
  },
  {
    slug: "real-estate-websites",
    title: "Real Estate Websites",
    summary: "Showcase projects with a clear, responsive digital presence.",
    description: "Modern, responsive websites help real estate developers present projects, property information, galleries, location details, and enquiry forms in one place.",
    image: realEstateWebsiteImage,
    imageAlt: "Real estate project website displayed on a desktop monitor",
    features: [
      "Responsive website layouts.",
      "Project and property galleries.",
      "Location and project information.",
      "Enquiry and lead-capture forms.",
    ],
    benefit: "Prospective customers can find project details and submit an enquiry from a single, accessible experience.",
    ctaLabel: "Build Your Website",
  },
  {
    slug: "smart-crm-dashboard",
    title: "Smart CRM Dashboard",
    summary: "Organize leads, meetings, and follow-ups in one place.",
    description: "A centralized dashboard can help teams manage leads, customer information, follow-ups, meetings, enquiries, and sales progress, with role-based access where supported.",
    image: crmDashboardImage,
    imageAlt: "Real estate CRM dashboard showing a sales pipeline, customer leads, and analytics",
    features: [
      "Lead and customer management.",
      "Follow-up and meeting tracking.",
      "Centralized sales pipeline visibility.",
      "Role-based access where implemented.",
    ],
    benefit: "A shared overview helps teams keep customer conversations and next steps organized.",
    ctaLabel: "Explore CRM Solutions",
  },
  {
    slug: "whatsapp-smart-bot",
    title: "WhatsApp Smart Bot",
    summary: "Make it easier to ask, discover, and book a visit.",
    description: "WhatsApp-based customer engagement can answer property questions, share project information, collect enquiries, and help customers request visits when the relevant integrations are configured.",
    image: whatsappBotImage,
    imageAlt: "Illustration of a WhatsApp property enquiry conversation with a customer support bot",
    features: [
      "Automated responses where configured.",
      "Project and property information.",
      "Enquiry collection.",
      "Visit-booking assistance where integrated.",
    ],
    benefit: "Customers can ask questions through a familiar messaging channel, with capabilities depending on the connected setup.",
    ctaLabel: "Discuss WhatsApp Automation",
  },
];

export function getSolutionCards(services: Pick<Service, "slug" | "summary">[] = []): SolutionCard[] {
  return solutionCatalog.map((solution) => {
    const service = services.find((item) => item.slug === solution.slug);
    return {
      ...solution,
      summary: service?.summary.trim() || solution.summary,
    };
  });
}
