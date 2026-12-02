import { SERVICES } from '../../../data';
import { Section, SectionHeader } from '../../ui';
import styles from './Services.module.css';

export function Services() {
  return (
    <Section id="tjenester" tone="white">
      <SectionHeader
        eyebrow="Få det unna"
        title="Hva står på din liste?"
        intro={
          <>
            Fra en ustelt hage til fire vinterdekk.
            <br />
            Finn hjelp til de små tingene som tar tid.
          </>
        }
      />
      <ul className={styles.list}>
        {SERVICES.map((service) => (
          <li key={service}>
            <a href="#jobber" className={styles.item}>
              <strong>{service}</strong>
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
}
