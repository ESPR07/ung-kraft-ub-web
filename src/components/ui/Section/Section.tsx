import type { ReactNode } from 'react';
import { cx } from '../../../utils';
import { Container } from '../Container';
import { Eyebrow } from '../Eyebrow';
import styles from './Section.module.css';

interface SectionProps {
  id?: string;
  tone?: 'light' | 'dark' | 'white';
  className?: string;
  children: ReactNode;
}

export function Section({ id, tone = 'light', className, children }: SectionProps) {
  return (
    <section id={id} className={cx(styles.section, styles[tone], className)}>
      <Container>{children}</Container>
    </section>
  );
}

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  intro?: ReactNode;
  tone?: 'dark' | 'light';
  className?: string;
}

export function SectionHeader({ eyebrow, title, intro, tone = 'dark', className }: SectionHeaderProps) {
  return (
    <header className={cx(styles.header, className)}>
      <Eyebrow tone={tone}>{eyebrow}</Eyebrow>
      <h2 className={styles.title}>{title}</h2>
      {intro && <p className={styles.intro}>{intro}</p>}
    </header>
  );
}
