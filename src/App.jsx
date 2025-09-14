import SampleComponent from './components/SampleComponent';
import withTheme from './components/withTheme';
import { useTheme } from './context/ThemeContext';

const ThemedSample = withTheme(SampleComponent);

function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4">
      <button
        onClick={toggleTheme}
        className="mb-8 px-6 py-2 rounded bg-indigo-600 text-white hover:bg-indigo-700 transition"
      >
        Switch to {theme === 'light' ? 'Dark' : 'Light'} Mode
      </button>

      <ThemedSample />
    </div>
  );
}

export default App;
