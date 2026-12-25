"use client";

import { useState, type ReactNode } from "react";
import { Button, SmartLink } from "@once-ui-system/core";
import styles from "./LabShowcase.module.scss";

type LabEntry = { title: string; description: ReactNode; href?: string };

export default function LabShowcase({ entries }: { entries: LabEntry[] }) {
  const [index, setIndex] = useState(0);
  const total = entries.length;
  const lab = entries[index];

  if (!lab) return <p className={styles.empty}>Lab reports will be added here.</p>;

  const move = (direction: number) =>
    setIndex((current) => Math.max(0, Math.min(current + direction, total - 1)));

  return (
    <section className={styles.showcase} aria-label="Lab showcase" data-heading-reveal-native>
      <div className={styles.topline}>
        <span className={styles.position} aria-live="polite">Lab {index + 1} of {total}</span>
        <div className={styles.progress} aria-hidden="true">
          <span style={{ width: `${((index + 1) / total) * 100}%` }} />
        </div>
      </div>
      <div className={styles.stage} aria-live="polite" aria-atomic="true">
        <article key={index} className={styles.lab}>
          <h3 className={styles.title}>
            {lab.href ? <SmartLink href={lab.href}>{lab.title}</SmartLink> : lab.title}
          </h3>
          <p className={styles.description}>{lab.description}</p>
        </article>
      </div>
      <div className={styles.controls}>
        <Button variant="secondary" size="m" label="Previous" disabled={index === 0} onClick={() => move(-1)} />
        <Button variant="secondary" tone="brand" size="m" label="Next lab" disabled={index === total - 1} onClick={() => move(1)} />
      </div>
      <div className={styles.dots} aria-label="Select a lab">
        {entries.map((entry, i) => (
          <button
            key={entry.title}
            type="button"
            className={styles.dot}
            aria-label={`Lab ${i + 1}: ${entry.title}`}
            title={entry.title}
            aria-current={i === index ? "true" : undefined}
            onClick={() => setIndex(i)}
          />
        ))}
      </div>
    </section>
  );
}
