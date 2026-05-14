import { ThemeProvider, useTheme } from './context/ThemeContext';
import Header from './components/Header';
import Content from './components/Content';
import './styles/global.css';

function AppContent() {
  const { theme } = useTheme();

  return (
    <div className={`app-container ${theme}`}>
      <Header />
      <Content />
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

export default App;