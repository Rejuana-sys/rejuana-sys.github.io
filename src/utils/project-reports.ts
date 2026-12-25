import fs from "node:fs";
import path from "node:path";

// Place the actual PDFs in public/documents/projects/<project-slug>/.
// A static build discovers them and presents a link to every attached report.
export function getProjectReports(slug: string): { name: string; href: string }[] {
  const directory = path.join(process.cwd(), "public", "documents", "projects", slug);
  if (!fs.existsSync(directory)) return [];
  return fs.readdirSync(directory, { withFileTypes: true })
    .filter((file) => file.isFile() && /\.pdf$/i.test(file.name))
    .sort((a, b) => a.name.localeCompare(b.name))
    .map((file) => ({
      name: file.name.replace(/\.pdf$/i, "").replace(/[-_]+/g, " "),
      href: `/documents/projects/${encodeURIComponent(slug)}/${encodeURIComponent(file.name)}`,
    }));
}
