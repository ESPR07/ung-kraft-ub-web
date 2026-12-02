import { Button, Eyebrow, Section, SectionHeader } from '../../ui';
import styles from './Audience.module.css';

export function Audience() {
  return (
    <Section id="for-hvem" tone="white">
      <SectionHeader eyebrow="Plass til flere" title="Hjelp som går begge veier." />
      <div className={styles.grid}>
        <article className={styles.panel}>
          <Eyebrow>01 / For deg som trenger hjelp</Eyebrow>
          <h3 className={styles.title}>Mer tid til det som betyr noe.</h3>
          <p className={styles.text}>
            For familier med fulle dager, eldre som trenger en ekstra hånd, og bedrifter eller
            borettslag med små oppgaver på listen.
          </p>
          <Button href="#jobber">Finn en hjelper</Button>
        </article>

        <article className={`${styles.panel} ${styles.dark}`}>
          <Eyebrow tone="light">02 / For deg som vil jobbe</Eyebrow>
          <h3 className={styles.title}>Din innsats. En forskjell.</h3>
          <p className={styles.text}>
            For ungdom som vil få arbeidserfaring, tjene egne penger og bidra i nærmiljøet. Finn
            oppgaver som passer det du kan.
          </p>
          <Button href="#jobber" variant="light">Se ledige småjobber</Button>
        </article>
      </div>
    </Section>
  );
}
