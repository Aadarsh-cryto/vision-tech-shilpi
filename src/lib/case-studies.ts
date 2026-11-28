import plotImage from "@/public/case/plot.png";
import visualizationImage from "@/public/case/2nd img.png";
import crmImage from "@/public/case/3rd.png";
import whatsappImage from "@/public/case/4.png";

export const caseStudiesIntro = "Explore how real estate technology can simplify property discovery, bring architectural concepts to life, improve customer management, and make property enquiries easier. These examples showcase how digital experiences can support different stages of the real estate journey, from exploring a plotted development to engaging with prospective buyers.";

export const caseStudies = [
  {
    slug: "interactive-plot-selection",
    category: "INTERACTIVE PLOT LAYOUTS",
    title: "From Static Maps to Interactive Plot Selection",
    summary: "Turn a complex plotted development into a clear, explorable property experience.",
    image: plotImage,
    imageAlt: "Aerial plotted development layout with clearly marked individual plots and roads",
    challenge: "A large plotted development can be difficult to understand from a flat layout. Buyers need help locating a plot, comparing its position, and understanding nearby roads and amenities.",
    oldWay: [
      "Buyers rely on static layout images or printed maps.",
      "Finding a specific plot can require manual assistance.",
      "Plot positions and nearby locations are difficult to interpret at a glance.",
    ],
    newWay: [
      "Present the property as an interactive 2D plot layout.",
      "Let visitors explore and select individual plots where supported.",
      "Show relevant plot details and location information alongside the layout.",
    ],
    features: ["Interactive 2D plot map", "Plot boundaries and location markers", "Property dimensions and plot details", "Clear project and location visualization"],
    benefits: ["Makes large layouts easier to understand", "Helps buyers find plots with less manual guidance", "Gives sales teams a clearer way to present location context"],
  },
  {
    slug: "unbuilt-properties-to-life",
    category: "IMMERSIVE 3D VISUALIZATION",
    title: "Bringing Unbuilt Properties to Life",
    summary: "Help people picture a property before construction is complete with immersive architectural visualization.",
    image: visualizationImage,
    imageAlt: "Modern home visualization combining an architectural wireframe and a finished exterior",
    challenge: "Plans and construction drawings communicate dimensions, but they can be hard for buyers to translate into a feeling for the finished home, its exterior, and the spaces within it.",
    oldWay: [
      "Buyers interpret floor plans and technical drawings on their own.",
      "It can be difficult to picture materials, proportions, and finished spaces.",
      "Sales conversations depend on explaining details that are not yet visible on site.",
    ],
    newWay: [
      "Present proposed properties through realistic 3D visualizations.",
      "Show exterior design, spatial relationships, and layouts in a familiar visual form.",
      "Give buyers a more immersive way to explore a planned property before a visit.",
    ],
    features: ["Realistic exterior visualization", "Architectural design presentation", "Spatial and layout visualization", "Immersive property exploration experience"],
    benefits: ["Makes design intent easier to communicate", "Helps buyers build a clearer mental picture", "Supports more informed conversations earlier in the property journey"],
  },
  {
    slug: "organizing-leads-follow-ups",
    category: "REAL ESTATE CRM",
    title: "Organizing Leads and Follow-ups",
    summary: "Bring customer conversations and next steps into a more organized property sales workflow.",
    image: crmImage,
    imageAlt: "Real estate team reviewing a CRM dashboard and property sales pipeline",
    challenge: "When enquiries and follow-ups live across separate conversations and personal notes, teams can lose visibility into who needs a response and what should happen next.",
    oldWay: [
      "Lead details are scattered across spreadsheets, inboxes, and individual notes.",
      "Remembering follow-ups and meeting outcomes takes manual effort.",
      "Managers have limited visibility into enquiry status and sales progress.",
    ],
    newWay: [
      "Use a centralized dashboard to organize leads and customer information.",
      "Track follow-ups, meetings, and enquiries in one workflow.",
      "Review pipeline progress and role-based access where implemented.",
    ],
    features: ["Lead and customer management", "Follow-up and meeting tracking", "Centralized sales pipeline visibility", "Role-based access where implemented"],
    benefits: ["Makes the next action easier to see", "Reduces dependence on disconnected manual records", "Gives teams a shared view of customer progress"],
  },
  {
    slug: "easier-property-enquiries",
    category: "WHATSAPP CUSTOMER ENGAGEMENT",
    title: "Making Property Enquiries Easier",
    summary: "Give prospective buyers a familiar way to ask questions and find useful project information.",
    image: whatsappImage,
    imageAlt: "Prospective property buyer viewing a real estate conversation on a smartphone",
    challenge: "A buyer with a quick question may have to search for contact details, wait for a call back, or repeat project information across several conversations.",
    oldWay: [
      "Enquiries depend on calls or forms that may not suit every buyer.",
      "Project information can be difficult to find during a conversation.",
      "Collecting enquiry details and coordinating a visit can take repeated manual steps.",
    ],
    newWay: [
      "Offer WhatsApp-based customer engagement for property questions.",
      "Share project information and collect enquiry details in the conversation.",
      "Help customers request a visit where the relevant workflow is integrated.",
    ],
    features: ["Automated responses where configured", "Project and property information", "Enquiry collection", "Visit-booking assistance where integrated"],
    benefits: ["Makes it easier to start a property conversation", "Keeps useful project details close to the enquiry", "Helps teams capture requests for timely follow-up"],
  },
] as const;

export type CaseStudy = (typeof caseStudies)[number];

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((study) => study.slug === slug);
}
