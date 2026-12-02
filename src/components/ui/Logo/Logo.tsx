import { cx } from '../../../utils';
import styles from './Logo.module.css';

interface LogoProps {
  href?: string;
  tone?: 'dark' | 'light';
  className?: string;
}

/** Expects /logo.png in the Vite `public/` folder. */
export function Logo({ href = '#', tone = 'light', className }: LogoProps) {
  return (
    <a href={href} className={cx(styles.logo, styles[tone], className)}>
      <img className={styles.mark} src="/src/assets/logo.png" alt="Logo" width={40} height={40} />
      <span className={styles.word}>
        Ung<span className={styles.strong}>Kraft</span>
        <span className={styles.suffix}>UB</span>
      </span>
    </a>
  );
}
