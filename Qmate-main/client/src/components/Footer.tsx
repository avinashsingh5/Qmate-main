import { MessageSquare, Mail, Phone, MapPin } from 'lucide-react';
import { Language } from '../types/chatbot';

interface FooterProps {
  language: Language;
}

const labels = {
  tagline: {
    english: 'AI-powered multilingual chatbot providing 24/7 support to college students in English, Hindi, and Marathi.',
    hindi: 'एआई-संचालित बहुभाषी चैटबॉट जो अंग्रेजी, हिंदी और मराठी में कॉलेज छात्रों को 24/7 सहायता प्रदान करता है।',
    marathi: 'एआय-संचालित बहुभाषिक चॅटबॉट जो इंग्रजी, हिंदी आणि मराठीमध्ये कॉलेज विद्यार्थ्यांना २४/७ सहाय्य प्रदान करतो.',
  },
  quickLinks: {
    english: 'Quick Links',
    hindi: 'त्वरित लिंक',
    marathi: 'झटपट दुवे',
  },
  features: { english: 'Features', hindi: 'विशेषताएं', marathi: 'वैशिष्ट्ये' },
  howItWorks: { english: 'How It Works', hindi: 'यह कैसे काम करता है', marathi: 'हे कसे कार्य करते' },
  topics: { english: 'Topics', hindi: 'विषय', marathi: 'विषय' },
  languages: { english: 'Languages', hindi: 'भाषाएँ', marathi: 'भाषा' },
  support: { english: 'Support', hindi: 'समर्थन', marathi: 'समर्थन' },
  helpCenter: { english: 'Help Center', hindi: 'सहायता केंद्र', marathi: 'मदत केंद्र' },
  privacy: { english: 'Privacy Policy', hindi: 'गोपनीयता नीति', marathi: 'गोपनीयता धोरण' },
  terms: { english: 'Terms of Service', hindi: 'सेवा की शर्तें', marathi: 'सेवेच्या अटी' },
  contactUs: { english: 'Contact Us', hindi: 'हमसे संपर्क करें', marathi: 'आमच्याशी संपर्क साधा' },
  contact: { english: 'Contact', hindi: 'संपर्क', marathi: 'संपर्क' },
  availability: { english: 'Powered by AI • Available in English, हिंदी, and मराठी', hindi: 'एआई द्वारा संचालित • अंग्रेजी, हिंदी और मराठी में उपलब्ध', marathi: 'एआयद्वारे समर्थित • इंग्रजी, हिंदी आणि मराठीमध्ये उपलब्ध' },
} as const;

export function Footer({ language }: FooterProps) {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <MessageSquare className="text-blue-500" size={28} />
              <span className="text-white font-bold text-lg">College Assistant</span>
            </div>
            <p className="text-sm leading-relaxed">
              {labels.tagline[language]}
            </p>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">{labels.quickLinks[language]}</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#features" className="hover:text-white transition-colors">{labels.features[language]}</a>
              </li>
              <li>
                <a href="#how-it-works" className="hover:text-white transition-colors">{labels.howItWorks[language]}</a>
              </li>
              <li>
                <a href="#topics" className="hover:text-white transition-colors">{labels.topics[language]}</a>
              </li>
              <li>
                <a href="#languages" className="hover:text-white transition-colors">{labels.languages[language]}</a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">{labels.support[language]}</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:text-white transition-colors">{labels.helpCenter[language]}</a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">{labels.privacy[language]}</a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">{labels.terms[language]}</a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">{labels.contactUs[language]}</a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">{labels.contact[language]}</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <Mail size={16} className="mt-1 flex-shrink-0" />
                <span>support@college.edu</span>
              </li>
              <li className="flex items-start gap-2">
                <Phone size={16} className="mt-1 flex-shrink-0" />
                <span>+91 1234567890</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin size={16} className="mt-1 flex-shrink-0" />
                <span>College Campus, City, State - 123456</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-sm text-center">
          <p>
            &copy; {new Date().getFullYear()} College Assistant. All rights reserved.
          </p>
          <p className="mt-2 text-gray-500">
            {labels.availability[language]}
          </p>
        </div>
      </div>
    </footer>
  );
}
