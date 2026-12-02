import { Button, Eyebrow, Section } from '../../ui';
import styles from './FinalCta.module.css';

export function FinalCta() {
  return (
    <Section tone="dark">
      <div className={styles.inner}>
        <Eyebrow tone="light">Sammen får vi det gjort</Eyebrow>
        <h2 className={styles.title}>En liten jobb. En god start.</h2>
        <Button href="#jobber" size="lg">Legg ut din første jobb</Button>
      </div>
    </Section>
  );
}
