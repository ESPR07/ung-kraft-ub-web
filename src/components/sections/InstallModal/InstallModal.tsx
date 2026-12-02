import { Button } from '../../ui';
import styles from './InstallModal.module.css';

interface InstallModalProps {
  open: boolean;
  onClose: () => void;
}

export function InstallModal({ open, onClose }: InstallModalProps) {
  if (!open) return null;

  return (
    <div className={styles.backdrop} onClick={onClose}>
      <div
        className={styles.dialog}
        role="dialog"
        aria-modal="true"
        aria-labelledby="install-title"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 id="install-title" className={styles.title}>Ta med UngKraft.</h2>
        <p className={styles.lead}>
          Åpne denne nettsiden i Safari eller Chrome, utenfor chatten, for å installere appen.
        </p>

        <h3 className={styles.subtitle}>iPhone og iPad</h3>
        <ol className={styles.steps}>
          <li>Åpne nettsiden i <strong>Safari</strong>.</li>
          <li>Trykk <strong>Del</strong> og velg <strong>Legg til på Hjem-skjerm</strong>.</li>
          <li>Velg <strong>Åpne som nettapp</strong> hvis valget vises, og trykk <strong>Legg til</strong>.</li>
        </ol>

        <h3 className={styles.subtitle}>Android</h3>
        <ol className={styles.steps}>
          <li>Åpne nettsiden i <strong>Chrome</strong>.</li>
          <li>Trykk <strong>⋮</strong> øverst til høyre.</li>
          <li>Velg <strong>Installer app</strong> eller <strong>Legg til på startskjermen</strong>, og bekreft.</li>
        </ol>

        <h3 className={styles.subtitle}>På datamaskin</h3>
        <p className={styles.text}>Se etter installasjonsikonet i adressefeltet i Chrome eller Edge.</p>

        <p className={styles.note}>
          Du trenger internett for jobber og bud. Tilgangen til egne oppdrag lagres på enheten.
          Installer helst før du legger ut den første jobben, siden nettappen kan ha separat lagring
          fra nettleseren.
        </p>

        <Button fullWidth onClick={onClose}>Skjønner</Button>
      </div>
    </div>
  );
}
