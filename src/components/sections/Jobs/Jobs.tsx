import { JOB_TYPES, TIME_SLOTS } from "../../../data";
import { Button, Chip, Section, SectionHeader } from "../../ui";
import styles from "./Jobs.module.css";
import type { Job, Bid } from "../../../types";
import { JobCard } from "./JobCard";
import { useState } from "react";

interface JobsProps {
  jobs: Job[];
  bids: Bid[];
  onPostJob: () => void;
  onBid: (job: Job) => void;
}

export function Jobs({ jobs, bids, onPostJob, onBid }: JobsProps) {
  const [timing, setTiming] = useState<string | null>(null);
  const [type, setType] = useState<string>(JOB_TYPES[0]);

  const visibleJobs = jobs.filter((job) => {
    // job.timing is stored as "Planlagt – På et avtalt tidspunkt"
    const matchesTiming = !timing || job.timing.split(" – ")[0] === timing;
    const matchesType = type === JOB_TYPES[0] || job.type === type;
    return matchesTiming && matchesType;
  });

  const resetFilters = () => {
    setTiming(null);
    setType(JOB_TYPES[0]);
  };

  return (
    <Section id="jobber" tone="light">
      <div className={styles.top}>
        <SectionHeader
          className={styles.header}
          eyebrow="Finn din neste mulighet"
          title="Jobber som trenger deg."
        />
        <Button size="lg" onClick={onPostJob}>
          Legg ut en jobb
        </Button>
      </div>

      <p className={styles.label} id="time-label">
        Når passer det å jobbe? Velg en kategori.
      </p>
      <div className={styles.slots} role="group" aria-labelledby="time-label">
        {TIME_SLOTS.map((slot) => (
          <Chip
            key={slot.title}
            icon={slot.icon}
            title={slot.title}
            description={slot.text}
            selected={timing === slot.title}
            onClick={() => setTiming(timing === slot.title ? null : slot.title)}
          />
        ))}
      </div>

      <div className={styles.filters}>
        <span className={styles.status}>
          <strong>
            {visibleJobs.length === 1
              ? "1 jobb"
              : `${visibleJobs.length} jobber`}
          </strong>{" "}
          {timing ?? "Alle fire kategorier"}
        </span>
        <label className={styles.select}>
          <span className={styles.srOnly}>Jobbtype</span>
          <select  value={type} onChange={(e) => setType(e.target.value)}>
            {JOB_TYPES.map((type) => (
              <option key={type}>{type}</option>
            ))}
          </select>
        </label>
        <Button size="lg" onClick={onPostJob}>
          Legg ut en jobb
        </Button>
      </div>

      {visibleJobs.length > 0 ? (
        <ul className={styles.list} aria-live="polite">
          {visibleJobs.map((job) => (
            <JobCard
              key={job.id}
              job={job}
              bids={bids.filter((b) => b.jobId === job.id)}
              onBid={onBid}
            />
          ))}
        </ul>
      ) : (
        <div className={styles.emptyState}>
          <p className={styles.empty}>
            {jobs.length === 0
              ? 'Ingen jobber ennå. Legg ut den første!'
              : 'Ingen jobber matcher valget ditt.'}
          </p>
          {jobs.length > 0 && (
            <Button variant="outline" onClick={resetFilters}>Nullstill filter</Button>
          )}
        </div>
      )}
    </Section>
  );
}
