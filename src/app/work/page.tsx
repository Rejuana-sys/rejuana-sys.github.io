import { notFound } from "next/navigation";
import Link from "next/link";
import { isRouteEnabled } from "@/utils/routes";
import { academicProjects, projectIntro } from "@/resources/academic-projects";
import { getProjectReports } from "@/utils/project-reports";
import AcademicProjectArt from "@/components/work/AcademicProjectArt";
import styles from "@/components/work/AcademicProjects.module.scss";
import { baseURL, work } from "@/resources";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: work.title,
  description: projectIntro,
  alternates: { canonical: `${baseURL}/work/` },
};

export default function Work() {
  if (!isRouteEnabled("/work")) notFound();

  return (
    <section className={styles.gallery}>
      <div className={styles.galleryHeader}>
        <h1>Projects</h1>
        <p>{projectIntro}</p>
      </div>
      <div className={styles.cards}>
        {academicProjects.map((project) => {
          const reports = getProjectReports(project.slug);
          return (
            <Link href={`/work/${project.slug}/`} className={styles.projectCard} key={project.slug} data-project-theme={project.theme}>
              <AcademicProjectArt theme={project.theme} />
              <div className={styles.cardContent}>
                <p className={styles.category}>{project.category}</p>
                <h2>{project.title}</h2>
                <p className={styles.cardSummary}>{project.summary}</p>
                <div className={styles.tags}>{project.focus.slice(0, 3).map((tag) => <span key={tag}>{tag}</span>)}</div>
                <div className={styles.cardFoot}>
                  <span>View project</span>
                  {reports.length > 0 && <span className={styles.reportCount}>{reports.length} PDF {reports.length === 1 ? "report" : "reports"}</span>}
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
