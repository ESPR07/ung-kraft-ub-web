import { Button, Container, Eyebrow } from '../../ui';
import { HeroVisual } from './HeroVisual';
import styles from './Hero.module.css';

export function Hero() {
  return (
    <section className={styles.hero}>
      <Container className={styles.grid}>
        <div className={styles.copy}>
          <Eyebrow tone="light">Lokal hjelp. Ung drivkraft.</Eyebrow>
          <h1 className={styles.title}>Små jobber. Store <span className={styles.headerSpan}>muligheter</span>.</h1>
          <p className={styles.lead}>
            Du får hjelp med det som må gjøres.
            <br />
            Unge får erfaring, ansvar og en god start.
          </p>
          <div className={styles.actions}>
            <Button href="#jobber" size="lg">Jeg trenger hjelp</Button>
            <Button href="#jobber" size="lg" variant="outline">Jeg vil jobbe</Button>
          </div>
          <p className={styles.tagline}>Beskriv jobben. Få bud. Velg selv.</p>
        </div>
        <HeroVisual />
      </Container>
    </section>
  );
}
