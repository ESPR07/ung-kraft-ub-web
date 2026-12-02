import type { ReactNode } from 'react';
import { cx } from '../../../utils';
import styles from './Eyebrow.module.css';

interface EyebrowProps {
  tone?: 'dark' | 'light';
  className?: string;
  children: ReactNode;
}

export function Eyebrow({ tone = 'dark', className, children }: EyebrowProps) {
  return <p className={cx(styles.eyebrow, styles[tone], className)}>{children}</p>;
}
