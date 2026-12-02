import { STEPS } from '../../../data';
import { Section, SectionHeader } from '../../ui';
import styles from './Steps.module.css';

export function Steps() {
  return (
    <Section id="slik" tone="dark">
      <SectionHeader
        tone="light"
        eyebrow="Enkelt fra start til ferdig"
        title="Din jobb. Ditt valg."
        intro={
          <>
            En budrunde gjør det lett å finne
            <br />
            hjelpen som passer deg.
          </>
        }
      />
      <ol className={styles.list}>
        {STEPS.map((step, index) => (
          <li key={step.title} className={styles.step}>
            <span className={styles.number}>{String(index + 1).padStart(2, '0')}</span>
            <h3 className={styles.title}>{step.title}</h3>
            <p className={styles.text}>{step.text}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
