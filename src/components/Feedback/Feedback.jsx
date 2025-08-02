import styles from './Feedback.module.css';

const Feedback = ({ good, neutral, bad, total, positivePercentage }) => {
  return (
    <>
      <div className={styles.feedback}>
        <p className={styles.good}>Good: {good}</p>
        <p className={styles.neutral}>Neutral: {neutral}</p>
        <p className={styles.bad}>Bad: {bad}</p>
      </div>
      <div className={styles.feedback}>
        <p>Total: {total}</p>
      </div>
      <div className={styles.feedback}>
        <p className={styles.positive}>Positive: {positivePercentage}%</p>
      </div>
    </>
  );
};

export default Feedback;
