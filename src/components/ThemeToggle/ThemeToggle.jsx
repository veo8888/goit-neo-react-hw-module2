import styles from './ThemeToggle.module.css';
export function ThemeToggle({ theme, toggle }) {
  return (
    <button
      onClick={toggle}
      aria-label="Switch screen theme"
      title="Change light/dark theme"
      className={styles.button}
    >
      {theme === 'dark' ? '🌞' : '🌙'}
    </button>
  );
}
