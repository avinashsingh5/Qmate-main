import { MessageSquare, ArrowRight } from 'lucide-react';
import { Language } from '../types/chatbot';

interface CTAProps {
  onGetStarted: () => void;
  language?: Language;
}

const labels = {
  title: {
    english: 'Ready to Get Started?',
    hindi: 'शुरू करने के लिए तैयार?',
    marathi: 'सुरू करण्यास तयार आहात?',
  },
  cta: {
    english: 'Start Chatting Now',
    hindi: 'अभी चैटिंग शुरू करें',
    marathi: 'आता चॅटिंग सुरू करा',
  },
  bullets: {
    english: ['No registration required', '100% free to use', 'Instant responses'],
    hindi: ['पंजीकरण आवश्यक नहीं', '100% मुफ्त उपयोग', 'तत्काल उत्तर'],
    marathi: ['नोंदणी आवश्यक नाही', '१००% मोफत', 'तत्काळ उत्तरे'],
  },
} as const;

export function CTA({ onGetStarted, language = 'english' }: CTAProps) {
  return (
    <div className="py-24 bg-gradient-to-r from-blue-600 to-blue-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className="flex items-center justify-center mb-8">
            <div className="bg-white text-blue-600 p-4 rounded-2xl shadow-lg">
              <MessageSquare size={48} />
            </div>
          </div>

          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
            {labels.title[language]}
          </h2>

          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Join thousands of students getting instant answers to their questions
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <button
              onClick={onGetStarted}
              className="group bg-white text-blue-600 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-gray-50 transition-all shadow-lg hover:shadow-xl flex items-center gap-2"
            >
              {labels.cta[language]}
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-8 text-blue-100">
            {labels.bullets[language].map((text, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span>{text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
