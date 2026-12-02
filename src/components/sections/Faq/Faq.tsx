import { FAQ } from '../../../data';
import { AccordionItem, Container, SectionHeader } from '../../ui';
import styles from './Faq.module.css';

export function Faq() {
  return (
    <section id="faq" className={styles.faq}>
      <Container narrow>
        <SectionHeader eyebrow="Lurer du på noe?" title="Godt å vite." />
        <div className={styles.list}>
          {FAQ.map((item) => (
            <AccordionItem key={item.q} question={item.q}>
              {item.a}
            </AccordionItem>
          ))}
        </div>
      </Container>
    </section>
  );
}
