import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

try {
  const ping = await prisma.$queryRaw`SELECT 1 AS result`;
  console.log(`Neon connection: OK (SELECT 1 returned ${ping[0].result})`);

  const existingTables = await prisma.$queryRaw`
    SELECT table_name
    FROM information_schema.tables
    WHERE table_schema = 'public' AND table_type = 'BASE TABLE'
    ORDER BY table_name
  `;
  console.log(
    `Public tables (${existingTables.length}): ${existingTables.map(({ table_name }) => table_name).join(", ") || "none"}`,
  );

  const [tables] = await prisma.$queryRaw`
    SELECT
      to_regclass('"Service"')::text AS service_table,
      to_regclass('"Project"')::text AS project_table
  `;
  console.log(
    `Existing tables: Service=${tables.service_table ?? "absent"}, Project=${tables.project_table ?? "absent"}`,
  );

  if (tables.service_table) {
    const services = await prisma.service.findMany({ where: { published: true }, take: 1 });
    console.log(`Published services query: OK (${services.length} sample row(s))`);
  } else {
    console.log("Published services query: skipped (table absent)");
  }

  if (tables.project_table) {
    const projects = await prisma.project.findMany({ where: { published: true }, take: 1 });
    console.log(`Published projects query: OK (${projects.length} sample row(s))`);
  } else {
    console.log("Published projects query: skipped (table absent)");
  }
} catch (error) {
  const message = String(error?.message ?? error).replaceAll(
    process.env.DATABASE_URL ?? "\0",
    "[DATABASE_URL]",
  );
  console.error(`Database check failed (${error?.code ?? error?.name ?? "error"}): ${message}`);
  process.exitCode = 1;
} finally {
  await prisma.$disconnect();
}
