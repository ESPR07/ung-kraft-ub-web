import type { ReactNode } from 'react';
import { cx } from '../../../utils';
import styles from './Notice.module.css';

interface NoticeProps {
  className?: string;
  children: ReactNode;
}

export function Notice({ className, children }: NoticeProps) {
  return (
    <p role="note" className={cx(styles.notice, className)}>
      {children}
    </p>
  );
}