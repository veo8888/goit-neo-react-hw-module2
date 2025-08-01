import { useTheme } from './hooks/useTheme';
import { Header } from './components/Header/Header';

import './App.css';

function App() {
  const [theme, toggle] = useTheme();

  return (
    <>
      <Header theme={theme} toggle={toggle} />
      <h1>Homework-02</h1>
      <hr />
    </>
  );
}

export default App;
