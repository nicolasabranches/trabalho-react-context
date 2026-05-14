import { useTheme } from '../context/ThemeContext';

const Content = () => {
  const { theme } = useTheme();

  return (
    <main className={`content ${theme}`}>
      <h1>Gerenciamento de Estado Global</h1>
      <p>O tema atual selecionado é: <strong>{theme}</strong></p>
      <div className="card">
        <p>Este componente altera suas cores automaticamente via Contexto.</p>
      </div>
    </main>
  );
};

export default Content;