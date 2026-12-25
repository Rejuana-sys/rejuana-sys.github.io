import {
  PiShieldCheckDuotone,
  PiGraphDuotone,
  PiPackageDuotone,
  PiBankDuotone,
  PiFlowArrowDuotone,
  PiLockKeyDuotone,
} from "react-icons/pi";
import type { ProjectTheme } from "@/resources/academic-projects";
import styles from "./AcademicProjects.module.scss";

const illustrations = {
  identity: PiShieldCheckDuotone,
  geometry: PiGraphDuotone,
  inventory: PiPackageDuotone,
  banking: PiBankDuotone,
  concurrency: PiFlowArrowDuotone,
  cryptography: PiLockKeyDuotone,
};

export default function AcademicProjectArt({ theme }: { theme: ProjectTheme }) {
  const Illustration = illustrations[theme];
  return (
    <div className={styles.art} data-project-theme={theme} aria-hidden="true">
      <div className={styles.gridLines} />
      <div className={styles.orbit} />
      <div className={styles.orbitInner} />
      <div className={styles.artIcon}><Illustration /></div>
      <div className={styles.signal} />
    </div>
  );
}
