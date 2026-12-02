import { Container, Logo } from '../../ui';
import styles from './Footer.module.css';

export function Footer() {
  return (
    <footer className={styles.footer}>
      <Container className={styles.inner}>
        <div className={styles.brand}>
          <Logo href="#" />
          <p className={styles.tagline}>Små jobber. Store muligheter.</p>
        </div>
        <a href="#slik" className={styles.link}>
          Slik fungerer det ↑
        </a>
      </Container>
    </footer>
  );
}
