import { NAV_LINKS } from '../../../data';
import { Button, Container, Logo } from '../../ui';
import styles from './Header.module.css';

export function Header() {
  return (
    <header className={styles.header}>
      <Container className={styles.inner}>
        <Logo href="#" />
        <nav className={styles.nav} aria-label="Hovedmeny">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className={styles.link}>
              {link.label}
            </a>
          ))}
        </nav>
        <Button href="#jobber" variant="light" className={styles.cta}>
          Legg ut en jobb
        </Button>
      </Container>
    </header>
  );
}
