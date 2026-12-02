import { Button, Container } from '../../ui';
import styles from './InstallBanner.module.css';

interface InstallBannerProps {
  onInstallClick: () => void;
}

/** Expects /icons/icon-192.png in the Vite `public/` folder. */
export function InstallBanner({ onInstallClick }: InstallBannerProps) {
  return (
    <div className={styles.banner}>
      <Container className={styles.inner}>
        <img className={styles.icon} src="/src/assets/logo.png" alt="Logo" width={48} height={48} />
        <div className={styles.text}>
          <strong className={styles.title}>UngKraft rett på hjemskjermen</strong>
          <span className={styles.sub}>Åpne småjobbene med ett trykk. Ingen appbutikk nødvendig.</span>
        </div>
        <Button variant="primary" onClick={onInstallClick}>
          Legg til på mobilen
        </Button>
      </Container>
    </div>
  );
}
