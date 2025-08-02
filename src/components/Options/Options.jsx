import styles from './Options.module.css';
import clsx from 'clsx';

const Options = ({ onLeaveFeedback, onReset, hasFeedback }) => {
  return (
    <div className={styles.options}>
      <button
        className={clsx(styles.button, styles.good)}
        onClick={() => onLeaveFeedback('good')}
      >
        Good
      </button>
      <button
        className={clsx(styles.button, styles.neutral)}
        onClick={() => onLeaveFeedback('neutral')}
      >
        Neutral
      </button>
      <button
        className={clsx(styles.button, styles.bad)}
        onClick={() => onLeaveFeedback('bad')}
      >
        Bad
      </button>
      {hasFeedback && (
        <button className={styles.button} onClick={onReset}>
          Reset
        </button>
      )}
    </div>
  );
};

export default Options;
