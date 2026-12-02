import { Eyebrow } from '../../ui';
import styles from './Hero.module.css';

export function HeroVisual() {
  return (
    <div className={styles.visual}>
      <Eyebrow tone="light" className={styles.kicker}>
        En liten jobb kan bety mye ↗
      </Eyebrow>

      <img
        className={styles.logo}
        src="/src/assets/logo.png"
        alt="UngKraft – hvit U og blå pil som peker oppover"
        width={480}
        height={480}
      />

      <div className={styles.noteCard}>
        <ArrowIcon className={styles.noteIcon} />
        <p className={styles.noteText}>
          Litt hjelp.
          <strong>Mye mulighet.</strong>
        </p>
      </div>

      <div className={styles.helpCard}>
        <span className={styles.helpIcon} aria-hidden="true">
          <LeafIcon />
        </span>
        <div className={styles.helpText}>
          <span className={styles.helpLabel}>Hjelp i hverdagen</span>
          <strong className={styles.helpTitle}>En plen mindre å tenke på.</strong>
        </div>
        <span className={styles.helpCheck} aria-hidden="true">
          <CheckIcon />
        </span>
      </div>

      <Eyebrow tone="light" className={styles.footnote}>
        UngKraft UB / Sammen får vi det gjort
      </Eyebrow>
    </div>
  );
}

/* Inline icons (lucide paths). Move to ui/Icon/ if you want them shared. */
const iconProps = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
} as const;

function ArrowIcon({ className }: { className?: string }) {
  return (
    <svg className={className} {...iconProps}>
      <path d="M7 17 17 7" />
      <path d="M7 7h10v10" />
    </svg>
  );
}

function LeafIcon() {
  return (
    <svg {...iconProps}>
      <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
      <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg {...iconProps}>
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}
