import { useTheme } from './hooks/useTheme';
import { Header } from './components/Header/Header';

import React, { useEffect, useState } from 'react';
import Description from './components/Description/Description';
import Options from './components/Options/Options';
import Feedback from './components/Feedback/Feedback';
import Notification from './components/Notification/Notification';

import styles from './App.module.css';

const App = () => {
  const [theme, toggle] = useTheme();

  const [feedback, setFeedback] = useState(() => {
    const stored = localStorage.getItem('feedback');
    return stored ? JSON.parse(stored) : { good: 0, neutral: 0, bad: 0 };
  });

  useEffect(() => {
    localStorage.setItem('feedback', JSON.stringify(feedback));
  }, [feedback]);

  const updateFeedback = type => {
    setFeedback(prev => ({ ...prev, [type]: prev[type] + 1 }));
  };

  const resetFeedback = () => {
    setFeedback({ good: 0, neutral: 0, bad: 0 });
  };

  const totalFeedback = feedback.good + feedback.neutral + feedback.bad;
  const positivePercentage = totalFeedback
    ? Math.round((feedback.good / totalFeedback) * 100)
    : 0;

  return (
    <>
      <Header theme={theme} toggle={toggle} />
      <div className={styles.conteiner}>
        <Description />
        <hr />
        <Options
          onLeaveFeedback={updateFeedback}
          onReset={resetFeedback}
          hasFeedback={totalFeedback > 0}
        />
        {totalFeedback > 0 ? (
          <Feedback
            good={feedback.good}
            neutral={feedback.neutral}
            bad={feedback.bad}
            total={totalFeedback}
            positivePercentage={positivePercentage}
          />
        ) : (
          <Notification message="No feedback yet" />
        )}
      </div>
    </>
  );
};

export default App;
