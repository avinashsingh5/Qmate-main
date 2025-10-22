import { Language } from "../types/chatbot";
import { LanguageSelector } from "./LanguageSelector";

interface HeaderProps {
  currentLanguage: Language;
  onLanguageChange: (language: Language) => void;
}

const labels = {
  gettingStarted: {
    english: "Getting Started",
    hindi: "शुरू करें",
    marathi: "सुरू करा",
  },
  features: {
    english: "Features",
    hindi: "विशेषताएं",
    marathi: "वैशिष्ट्ये",
  },
  howItWorks: {
    english: "How it Works",
    hindi: "कैसे काम करता है",
    marathi: "कसे काम करते",
  },
  profile: {
    english: "Profile",
    hindi: "प्रोफ़ाइल",
    marathi: "प्रोफाइल",
  },
  login: {
    english: "Login",
    hindi: "लॉगिन",
    marathi: "लॉगिन",
  },
} as const;

export function Header ({ currentLanguage, onLanguageChange }: HeaderProps) {
  const navItems = [
    { key: 'gettingStarted', href: "#getting-started" },
    { key: 'features', href: "#features" },
    { key: 'howItWorks', href: "#HowItWorks" },
    { key: 'profile', href: "#profile" },
  ] as const;

  return (
    <header className="w-full bg-white shadow-md fixed top-0 left-0 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
        {/* Logo */}
        <div className="text-2xl font-bold text-gray-800">Qmate</div>

        {/* Navigation */}
        <nav className="hidden md:block">
          <ul className="flex space-x-8">
            {navItems.map((item) => (
              <li key={item.key}>
                <a
                  href={item.href}
                  className="text-gray-800 hover:text-blue-500 transition-colors duration-300"
                >
                  {labels[item.key][currentLanguage]}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-4">
          <LanguageSelector
            currentLanguage={currentLanguage}
            onLanguageChange={onLanguageChange}
          />
          <button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition-colors duration-300">
            {labels.login[currentLanguage]}
          </button>
        </div>
      </div>
    </header>
  );
};

