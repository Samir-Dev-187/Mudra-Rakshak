import { useState, useRef, useEffect } from 'react';
import { Languages, ChevronDown, Globe, Check } from 'lucide-react';
import { useLanguage, INDIAN_LANGUAGES } from './LanguageContext';
import languagesIcon from "figma:asset/0f12975204dbf21c51f78fd82be515fe752387f4.png";

interface LanguageSelectorProps {
  variant?: 'login' | 'profile';
}

export function LanguageSelector({ variant = 'login' }: LanguageSelectorProps) {
  const { language, setLanguage, t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const selectedLanguage = INDIAN_LANGUAGES.find(lang => lang.code === language);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLanguageSelect = (code: string) => {
    setLanguage(code as any);
    setIsOpen(false);
  };

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Dropdown Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`flex items-center gap-2 rounded-xl border transition-smooth active:scale-95 ${ 
          variant === 'login' 
            ? 'px-4 py-2.5 bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-600 shadow-sm hover:shadow-md dark:hover:shadow-lg' 
            : 'w-full px-4 py-3 bg-gray-50 dark:bg-gray-800/50 border-gray-200 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700/50 justify-between'
        }`}
      >
        <div className="flex items-center gap-2">
          {variant === 'login' ? (
            <>
              <img 
                src={languagesIcon} 
                alt="Languages" 
                className="w-5 h-5"
              />
              <span className="text-sm text-gray-700 dark:text-gray-300 hidden sm:inline">{selectedLanguage?.name}</span>
            </>
          ) : (
            <>
              <img 
                src={languagesIcon} 
                alt="Languages" 
                className="w-5 h-5"
              />
              <span className="text-sm text-gray-700 dark:text-gray-300">{t('changeLanguage')}</span>
            </>
          )}
        </div>
        <ChevronDown className={`w-4 h-4 text-gray-600 dark:text-gray-400 transition-transform duration-250 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div 
          className={`absolute mt-2 w-64 bg-white dark:bg-gray-800 rounded-2xl shadow-premium-lg border border-gray-100 dark:border-gray-700 overflow-hidden animate-scale-in z-50 ${
            variant === 'login' ? 'top-full right-0' : 'top-full left-0'
          }`}
          style={{ 
            animation: 'slideDown 250ms cubic-bezier(0.34, 1.56, 0.64, 1)',
            transformOrigin: variant === 'login' ? 'top right' : 'top left'
          }}
        >
          {/* Header */}
          <div className="px-4 py-3 bg-gradient-to-r from-blue-50 to-green-50 dark:from-blue-900/30 dark:to-green-900/30 border-b border-gray-100 dark:border-gray-700">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-lg">🌐</span>
              <span className="text-sm text-gray-700 dark:text-gray-300">{t('language')}</span>
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400">{t('selectLanguage')}</p>
          </div>

          {/* Language List */}
          <div className="max-h-80 overflow-y-auto">
            {INDIAN_LANGUAGES.map((lang) => (
              <button
                key={lang.code}
                onClick={() => handleLanguageSelect(lang.code)}
                className={`w-full px-4 py-3 text-left transition-smooth hover:bg-blue-50 dark:hover:bg-blue-900/30 flex items-center justify-between ${
                  language === lang.code ? 'bg-blue-50 dark:bg-blue-900/30 border-l-4 border-[#1E88E5]' : ''
                }`}
              >
                <div>
                  <p className="text-sm text-gray-800 dark:text-gray-200">{lang.name}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">{lang.nativeName}</p>
                </div>
                {language === lang.code && (
                  <div className="w-6 h-6 bg-[#1E88E5] rounded-full flex items-center justify-center">
                    <Check className="w-3 h-3 text-white" />
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}