import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();
const services = [
  { title: "Interactive Plot Layouts", slug: "interactive-plot-layouts", summary: "Explore smart 2D maps and let every visitor find their place.", description: "Interactive plot maps help property teams present layouts clearly. Visitors can explore available plots and understand the wider plan.", icon: "⌘" },
  { title: "Immersive 3D Views", slug: "immersive-3d-views", summary: "Bring architecture to life with rich, realistic experiences.", description: "Explore property through immersive visualization that helps buyers understand the design, spaces, and setting before a visit.", icon: "◈" },
  { title: "Real Estate Websites", slug: "real-estate-websites", summary: "Showcase projects with a clear, responsive digital presence.", description: "Project-focused websites bring property information, imagery, and inquiries together in an accessible experience.", icon: "▤" },
  { title: "Smart CRM Dashboard", slug: "smart-crm-dashboard", summary: "Organize leads, meetings, and follow-ups in one place.", description: "A real estate CRM helps teams track inquiries, coordinate follow-ups, and keep customer conversations organized.", icon: "↗" },
  { title: "WhatsApp Smart Bot", slug: "whatsapp-smart-bot", summary: "Make it easier to ask, discover, and book a visit.", description: "WhatsApp automation can help answer common questions and route booking inquiries. Live WhatsApp integration requires provider credentials.", icon: "✳" },
];

try {
  const count = await prisma.service.count();
  if (count) {
    console.log("Services already exist; seed left all content unchanged.");
  } else {
    await prisma.service.createMany({ data: services.map((service) => ({ ...service, published: true })) });
    console.log("Added five replaceable starter services.");
  }
} finally {
  await prisma.$disconnect();
}
