import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { Button, Icon } from "@once-ui-system/core";
import { baseURL } from "@/resources";
import { academicProjects, getAcademicProject } from "@/resources/academic-projects";
import { isRouteEnabled } from "@/utils/routes";
import { getProjectReports } from "@/utils/project-reports";
import AcademicProjectArt from "@/components/work/AcademicProjectArt";
import styles from "@/components/work/AcademicProjects.module.scss";

export const dynamicParams = false;
export async function generateStaticParams() {
  return isRouteEnabled("/work") ? academicProjects.map(({ slug }) => ({ slug })) : [];
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = getAcademicProject((await params).slug);
  return project ? {
    title: `${project.title} | Rejuana Afrin`,
    description: project.summary,
    alternates: { canonical: `${baseURL}/work/${project.slug}/` },
  } : {};
}

export default async function Project({ params }: Props) {
  const { slug } = await params;
  const project = getAcademicProject(slug);
  if (!project || !isRouteEnabled("/work")) notFound();
  const reports = getProjectReports(slug);
  const position = academicProjects.findIndex((item) => item.slug === slug);
  const previous = academicProjects[position - 1];
  const next = academicProjects[position + 1];

  return (
    <article className={styles.caseStudy} data-project-theme={project.theme}>
      <nav className={styles.breadcrumb} aria-label="Breadcrumb">
        <Link href="/">About</Link><span aria-hidden="true">/</span><Link href="/work/">Projects</Link>
      </nav>
      <div className={styles.hero}>
        <div className={styles.heroCopy}>
          <p className={styles.category}>{project.category}</p>
          <h1>{project.title}</h1>
          <p>{project.summary}</p>
          <div className={styles.tags}>{project.focus.map((tag) => <span key={tag}>{tag}</span>)}</div>
        </div>
        <AcademicProjectArt theme={project.theme} />
      </div>

      <div className={`${styles.caseBody} ${reports.length === 0 ? styles.caseBodyFull : ""}`}>
        <div className={styles.narrative}>
          <section>
            <h2>Project overview</h2>
            <p>{project.overview}</p>
          </section>
          {project.contribution && <section>
            <h2>My contribution</h2>
            <p>{project.contribution}</p>
          </section>}
          <section>
            <h2>Technical focus</h2>
            <div className={styles.focusList}>{project.focus.map((item) => <span key={item}>{item}</span>)}</div>
          </section>
        </div>
        {reports.length > 0 && <aside className={styles.reportPanel} aria-label="Project reports" id="reports">
          <div className={styles.reportHeading}>
            <Icon name="resumePaper" size="l" />
            <h2>Project reports</h2>
          </div>
          <div className={styles.reportList}>
              {reports.map((report) => (
                <div key={report.href} className={styles.reportItem}>
                  <p>{report.name}</p>
                  <span className={styles.reportFormat}>PDF · Opens in a new tab</span>
                  <Button href={report.href} target="_blank" rel="noopener noreferrer" size="m" label="Read report" variant="secondary" aria-label={`Read ${report.name} (PDF, opens in a new tab)`} />
                </div>
              ))}
          </div>
        </aside>}
      </div>
      <nav className={styles.projectNav} aria-label="More projects">
        {previous ? <Link href={`/work/${previous.slug}/`}><span>Previous project</span><strong>{previous.title}</strong></Link> : <Link href="/work/"><span>Projects</span><strong>View all projects</strong></Link>}
        {next ? <Link href={`/work/${next.slug}/`}><span>Next project</span><strong>{next.title}</strong></Link> : <Link href="/work/"><span>Projects</span><strong>View all projects</strong></Link>}
      </nav>
    </article>
  );
}
