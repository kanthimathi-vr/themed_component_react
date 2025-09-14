import { useTheme } from '../context/ThemeContext';

const withTheme = (WrappedComponent) => {
  return (props) => {
    const { theme } = useTheme();

    // Tailwind dark mode works with a 'dark' class on the root wrapper
    return (
      <div className={theme === 'dark' ? 'dark' : ''}>
        <div className="bg-white dark:bg-gray-800 min-h-screen p-6 transition-colors duration-500">
          <WrappedComponent {...props} />
        </div>
      </div>
    );
  };
};

export default withTheme;
