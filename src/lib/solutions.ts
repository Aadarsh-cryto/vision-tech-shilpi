import type { Service } from "@prisma/client";
import type { StaticImageData } from "next/image";
import plotLayoutImage from "@/public/solimage/Neon Plot Layout at Dusk.png";
import immersive3dImage from "@/public/solimage/3dmodel.png";
import realEstateWebsiteImage from "@/public/solimage/realestatewebsite.png";
import crmDashboardImage from "@/public/solimage/crm.jpg";
import whatsappBotImage from "@/public/solimage/wpbot.png";
import attendanceSystemImage from "@/public/solimage/attdance system.png";
import geoTagFieldImage from "@/public/solimage/GeoTag Field Force Dashboard.png";
import notificationImage from "@/public/solimage/notification.png";
import visitVerificationImage from "@/public/solimage/visit verification.png";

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
  {
    slug: "attendance-system",
    title: "Attendance System",
    summary: "Smart attendance tracking for property teams and site staff.",
    description: "Digital attendance management helps property teams track site staff visits, work hours, and field team presence with accurate records and real-time visibility.",
    image: attendanceSystemImage,
    imageAlt: "Attendance tracking interface showing staff check-ins and work hour logs",
    features: [
      "Digital check-in and check-out.",
      "Site-wise attendance tracking.",
      "Work hour logs and reports.",
      "Real-time team presence visibility.",
    ],
    benefit: "Property managers can monitor field team attendance and site visits from a single dashboard.",
    ctaLabel: "Explore Attendance System",
  },
  {
    slug: "geotag-field-force",
    title: "GeoTag Field Force Dashboard",
    summary: "Track field teams and geo-tagged property visits on one dashboard.",
    description: "A location-aware dashboard helps teams manage field staff, verify site visits through geo-tagging, and coordinate property inspections across multiple locations.",
    image: geoTagFieldImage,
    imageAlt: "Field force dashboard with geo-tagged property visit locations on a map",
    features: [
      "Geo-tagged visit verification.",
      "Field team location tracking.",
      "Site inspection management.",
      "Multi-location coordination.",
    ],
    benefit: "Teams can verify property visits and manage field operations with location-based accountability.",
    ctaLabel: "Explore Field Force Tools",
  },
  {
    slug: "neon-plot-layouts",
    title: "Neon Plot Layouts",
    summary: "Vibrant, neon-styled plot visualization for modern property presentations.",
    description: "Neon-styled interactive plot layouts bring property boundaries and dimensions to life with striking visual design, perfect for modern real estate presentations.",
    image: plotLayoutImage,
    imageAlt: "Neon-styled interactive plot layout with glowing boundaries and plot markers",
    features: [
      "Neon-styled plot visualization.",
      "Interactive boundary markers.",
      "Plot dimension overlays.",
      "Modern visual presentation.",
    ],
    benefit: "Eye-catching plot layouts that stand out in property presentations and marketing materials.",
    ctaLabel: "View Neon Layouts",
  },
  {
    slug: "notification-system",
    title: "Notification System",
    summary: "Real-time alerts and notifications for property stakeholders.",
    description: "A notification system keeps buyers, sellers, and agents informed with real-time alerts about property updates, viewing schedules, and important announcements.",
    image: notificationImage,
    imageAlt: "Notification interface showing property alerts and update messages",
    features: [
      "Real-time push notifications.",
      "Property update alerts.",
      "Viewing schedule reminders.",
      "Multi-channel notification delivery.",
    ],
    benefit: "Stakeholders stay informed about property developments and scheduled activities without delay.",
    ctaLabel: "Set Up Notifications",
  },
  {
    slug: "visit-verification",
    title: "Visit Verification",
    summary: "Verify and manage property site visits with confidence.",
    description: "A visit verification system helps validate property site visits, record visitor details, and maintain secure access logs for real estate teams.",
    image: visitVerificationImage,
    imageAlt: "Visit verification interface showing verified site visits and visitor records",
    features: [
      "Visit check-in verification.",
      "Visitor identity validation.",
      "Site access logs.",
      "Visit history and reports.",
    ],
    benefit: "Secure and verified property visits with complete records for every site interaction.",
    ctaLabel: "Verify Site Visits",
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
