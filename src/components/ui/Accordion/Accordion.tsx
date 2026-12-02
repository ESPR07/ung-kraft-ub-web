import type { ReactNode } from 'react';
import styles from './Accordion.module.css';

interface AccordionItemProps {
  question: string;
  children: ReactNode;
}

/** Native <details> – open/close works without any JS. */
export function AccordionItem({ question, children }: AccordionItemProps) {
  return (
    <details className={styles.item}>
      <summary className={styles.summary}>
        <span>{question}</span>
        <span className={styles.chevron} aria-hidden="true" />
      </summary>
      <div className={styles.body}>{children}</div>
    </details>
  );
}
