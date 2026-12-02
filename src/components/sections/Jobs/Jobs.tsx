import { JOB_TYPES, TIME_SLOTS } from '../../../data';
import { Button, Chip, Section, SectionHeader } from '../../ui';
import styles from './Jobs.module.css';

interface JobsProps {
  onPostJob: () => void;
}

export function Jobs({ onPostJob }: JobsProps) {
  return (
    <Section id="jobber" tone="light">
      <div className={styles.top}>
        <SectionHeader
          className={styles.header}
          eyebrow="Finn din neste mulighet"
          title="Jobber som trenger deg."
        />
         <Button size="lg" onClick={onPostJob}>Legg ut en jobb</Button>
      </div>

      <p className={styles.label} id="time-label">Når passer det å jobbe? Velg en kategori.</p>
      <div className={styles.slots} role="group" aria-labelledby="time-label">
        {TIME_SLOTS.map((slot) => (
          <Chip key={slot.title} icon={slot.icon} title={slot.title} description={slot.text} />
        ))}
      </div>

      <div className={styles.filters}>
        <span className={styles.status}>
          <strong>Alle jobber</strong> Alle fire kategorier
        </span>
        <label className={styles.select}>
          <span className={styles.srOnly}>Jobbtype</span>
          <select defaultValue={JOB_TYPES[0]}>
            {JOB_TYPES.map((type) => (
              <option key={type}>{type}</option>
            ))}
          </select>
        </label>
         <Button size="lg" onClick={onPostJob}>Legg ut en jobb</Button>
      </div>

      <div className={styles.list} aria-live="polite">
        <p className={styles.empty}>Laster jobber…</p>
      </div>
    </Section>
  );
}
