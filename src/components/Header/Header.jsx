import clsx from 'clsx';
import styles from './Header.module.css';
import { ThemeToggle } from '../ThemeToggle/ThemeToggle';

export function Header({ theme, toggle }) {
  return (
    <header
      className={clsx(
        styles.header,
        theme === 'dark' ? styles.dark : styles.light
      )}
    >
      <nav className={styles.nav}>
        <p>
          <a className={styles.title} href="#">
            HOMEWORK-01
          </a>
        </p>
      </nav>
      <ThemeToggle theme={theme} toggle={toggle} />
    </header>
  );
}
