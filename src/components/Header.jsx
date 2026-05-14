import { useTheme } from '../context/ThemeContext';

const Header = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className={`header ${theme}`}>
      <h2>Trabalho Context API</h2>
      <button onClick={toggleTheme}>
        Ativar Modo {theme === 'light' ? 'Escuro' : 'Claro'}
      </button>
    </header>
  );
};

export default Header;