import { MessageSquare, ArrowRight } from 'lucide-react';
import { Language } from '../types/chatbot';

interface HeroProps {
  onGetStarted: () => void;
  language: Language;
}

const heroText = {
  titleTop: {
    english: 'Multilingual College',
    hindi: 'बहुभाषी कॉलेज',
    marathi: 'बहुभाषिक कॉलेज',
  },
  titleBottom: {
    english: 'Chatbot Assistant',
    hindi: 'चैटबोट सहायक',
    marathi: 'चॅटबॉट सहाय्यक',
  },
  subtitle1: {
    english: '24/7 AI-powered support for students in English, Hindi, and Marathi',
    hindi: 'अंग्रेजी, हिंदी और मराठी में छात्रों के लिए 24/7 एआई-संचालित सहायता',
    marathi: 'इंग्रजी, हिंदी आणि मराठी भाषेत विद्यार्थ्यांसाठी २४/७ एआय-संचालित सहाय्य',
  },
  subtitle2: {
    english: 'Get instant answers to your queries about admissions, fees, exams, library, hostel, and more',
    hindi: 'प्रवेश, फीस, परीक्षाओं, पुस्तकालय, छात्रावास और अधिक के बारे में अपने प्रश्नों के त्वरित उत्तर प्राप्त करें',
    marathi: 'प्रवेश, फी, परीक्षा, ग्रंथालय, वसतिगृह आणि इतर प्रश्नांची तत्काळ उत्तरे मिळवा',
  },
  cta: {
    english: 'Start Chatting Now',
    hindi: 'अभी चैटिंग शुरू करें',
    marathi: 'आता चॅटिंग सुरू करा',
  },
  learnMore: {
    english: 'Learn More',
    hindi: 'अधिक जानें',
    marathi: 'अधिक जाणून घ्या',
  },
  badges: {
    available: { english: 'Available 24/7', hindi: '24/7 उपलब्ध', marathi: '२४/७ उपलब्ध' },
    languages: { english: '3 Languages Supported', hindi: '3 भाषाएँ समर्थित', marathi: '३ भाषा समर्थित' },
    instant: { english: 'Instant Responses', hindi: 'तत्काल उत्तर', marathi: 'तत्काळ उत्तरे' },
  }
} as const;

export function Hero({ onGetStarted, language }: HeroProps) {
  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
        <div className="text-center">
          <div className="flex items-center justify-center mb-8">
            <div className="bg-blue-600 text-white p-4 rounded-2xl shadow-lg">
              <MessageSquare size={48} />
            </div>
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-gray-900 mb-6 leading-tight">
            {heroText.titleTop[language]}
            <span className="block text-blue-600">{heroText.titleBottom[language]}</span>
          </h1>

          <p className="text-xl sm:text-2xl text-gray-600 mb-4 max-w-3xl mx-auto leading-relaxed">
            {heroText.subtitle1[language]}
          </p>

          <p className="text-lg text-gray-500 mb-12 max-w-2xl mx-auto">
            {heroText.subtitle2[language]}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={onGetStarted}
              className="group bg-blue-600 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-blue-700 transition-all shadow-lg hover:shadow-xl flex items-center gap-2"
            >
              {heroText.cta[language]}
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>

            <a
              href="#features"
              className="bg-white text-gray-700 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-gray-50 transition-colors shadow-md border border-gray-200"
            >
              {heroText.learnMore[language]}
            </a>
          </div>

          <div className="mt-16 flex flex-wrap items-center justify-center gap-8 text-sm text-gray-600">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span>{heroText.badges.available[language]}</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <span>{heroText.badges.languages[language]}</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
              <span>{heroText.badges.instant[language]}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-1/2 w-72 h-72 bg-pink-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>
    </div>
  );
}
