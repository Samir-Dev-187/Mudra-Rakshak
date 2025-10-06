import { Moon, Sun } from 'lucide-react';
import { useTheme } from './ThemeContext';

export function DarkModeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div 
      onClick={toggleTheme}
      className="flex items-center justify-between cursor-pointer group p-5 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-smooth rounded-2xl"
    >
      <div className="flex items-center gap-4">
        <div className="w-10 h-10 bg-blue-50 dark:bg-blue-900/30 rounded-xl flex items-center justify-center transition-smooth">
          {theme === 'light' ? (
            <Moon className="w-5 h-5 text-[#1E88E5] transition-smooth" />
          ) : (
            <Sun className="w-5 h-5 text-yellow-500 transition-smooth" />
          )}
        </div>
        <div>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-0.5">Appearance</p>
          <p className="text-gray-800 dark:text-gray-200 transition-smooth">
            {theme === 'light' ? 'Light Mode' : 'Dark Mode'}
          </p>
        </div>
      </div>
      
      {/* Toggle Switch */}
      <div className="relative">
        <div className={`
          w-12 h-6 rounded-full transition-smooth duration-300 
          ${theme === 'dark' 
            ? 'bg-[#1E88E5] shadow-lg' 
            : 'bg-gray-300 dark:bg-gray-600'
          }
        `}>
          <div className={`
            absolute top-0.5 w-5 h-5 bg-white rounded-full shadow-sm transition-all duration-300 ease-in-out
            ${theme === 'dark' ? 'left-6' : 'left-0.5'}
          `}>
            <div className="w-full h-full rounded-full flex items-center justify-center">
              {theme === 'light' ? (
                <Sun className="w-3 h-3 text-yellow-500" />
              ) : (
                <Moon className="w-3 h-3 text-[#1E88E5]" />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}