import { saveHomepageSettings, saveNavigation } from "@/app/admin/actions";
import { getHomeContent } from "@/lib/home-content";
import { getNavigation } from "@/lib/site-navigation";

export const dynamic = "force-dynamic";

const fields = [
  ["heroEyebrow", "Hero eyebrow"], ["heroTitle", "Hero heading"], ["heroAccent", "Hero highlighted word"],
  ["heroDescription", "Hero description"], ["primaryCtaLabel", "Primary button label"], ["primaryCtaHref", "Primary button link"],
  ["secondaryCtaLabel", "Secondary link label"], ["secondaryCtaHref", "Secondary link"],
  ["solutionsEyebrow", "Solutions eyebrow"], ["solutionsTitle", "Solutions heading"],
  ["solutionsAccent", "Solutions highlighted line"], ["solutionsDescription", "Solutions introduction"],
  ["statementTitle", "About statement"], ["statementAccent", "About statement highlight"],
  ["contactEyebrow", "Contact eyebrow"], ["contactTitle", "Contact heading"],
  ["contactAccent", "Contact highlighted line"], ["footerTagline", "Footer tagline"],
  ["whyEyebrow", "Why us eyebrow"], ["whyTitle", "Why us heading"], ["whyDescription", "Why us description"],
  ["whyPointOne", "Why us point 1"], ["whyPointTwo", "Why us point 2"], ["whyPointThree", "Why us point 3"],
  ["innovationEyebrow", "Technology eyebrow"], ["innovationTitle", "Technology heading"], ["innovationDescription", "Technology description"],
  ["securityEyebrow", "Security eyebrow"], ["securityTitle", "Security heading"], ["securityDescription", "Security description"],
] as const;

export default async function HomepageSettings({ searchParams }: { searchParams: Promise<{ saved?: string; navigationSaved?: string; error?: string }> }) {
  const [content, navigation, params] = await Promise.all([getHomeContent(), getNavigation(), searchParams]);
  const navigationText = navigation.map(({ label, href }) => `${label} | ${href}`).join("\n");
  return <><header className="admin-page-head"><div><p className="eyebrow">SITE CONTENT</p><h1>Homepage settings</h1><p>Edit homepage copy and navigation without changing application code.</p></div></header><section className="admin-section"><h2>Homepage content</h2><form action={saveHomepageSettings} className="admin-edit-card"><div className="admin-form-grid">{fields.map(([key, label]) => <label key={key}>{label}{key.toLowerCase().includes("description") ? <textarea name={key} defaultValue={content[key]} rows={3} maxLength={600} required /> : <input name={key} defaultValue={content[key]} maxLength={600} required />}</label>)}</div><div className="admin-form-actions"><small>CTA links must be internal paths beginning with /.</small><button className="button" type="submit">Save homepage <span>↗</span></button></div></form>{params.saved && <p role="status" className="form-success">Homepage content saved.</p>}{params.error === "link" && <p role="alert" className="form-error">Use internal paths such as /solutions.</p>}{params.error === "required" && <p role="alert" className="form-error">Complete all required fields before saving.</p>}</section><section className="admin-section"><h2>Navigation</h2><form action={saveNavigation} className="admin-edit-card"><label className="admin-form-label">One item per line, in Label | /path format<textarea name="links" defaultValue={navigationText} maxLength={1200} rows={8} required /></label><div className="admin-form-actions"><small>Allowed pages: Home, Solutions, Products, Projects, Case studies, About, Contact.</small><button className="button" type="submit">Save navigation <span>↗</span></button></div></form>{params.navigationSaved && <p role="status" className="form-success">Navigation saved.</p>}{params.error === "navigation" && <p role="alert" className="form-error">Use unique allowed page paths and labels, one per line.</p>}</section></>;
}
