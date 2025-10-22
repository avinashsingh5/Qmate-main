import { GraduationCap, DollarSign, FileText, BookOpen, Home, Wifi } from 'lucide-react';
import { Language } from '../types/chatbot';

interface TopicsProps {
  language: Language;
}

const headings = {
  title: {
    english: 'Topics We Cover',
    hindi: 'हम जिन विषयों को कवर करते हैं',
    marathi: 'आम्ही कव्हर करतो ते विषय',
  },
  subtitle: {
    english: 'Get instant answers about all aspects of college life',
    hindi: 'कॉलेज जीवन के सभी पहलुओं के बारे में त्वरित उत्तर प्राप्त करें',
    marathi: 'कॉलेज जीवनाच्या सर्व पैलूंवर त्वरित उत्तरे मिळवा',
  },
} as const;

export function Topics({ language }: TopicsProps) {
  const topics = [
    {
      icon: GraduationCap,
      title: {
        english: 'Admissions',
        hindi: 'प्रवेश',
        marathi: 'प्रवेश',
      },
      examples: {
        english: ['Eligibility criteria', 'Application process', 'Important dates'],
        hindi: ['पात्रता मानदंड', 'आवेदन प्रक्रिया', 'महत्वपूर्ण तिथियां'],
        marathi: ['पात्रता निकष', 'अर्ज प्रक्रिया', 'महत्वाच्या तारखा'],
      }
    },
    {
      icon: DollarSign,
      title: {
        english: 'Fees & Scholarships',
        hindi: 'फीस और छात्रवृत्ति',
        marathi: 'फी आणि शिष्यवृत्ती',
      },
      examples: {
        english: ['Fee structure', 'Payment methods', 'Scholarship information'],
        hindi: ['फीस संरचना', 'भुगतान विधियाँ', 'छात्रवृत्ति जानकारी'],
        marathi: ['फी संरचना', 'पेमेंट पद्धती', 'शिष्यवृत्ती माहिती'],
      }
    },
    {
      icon: FileText,
      title: {
        english: 'Examinations',
        hindi: 'परीक्षा',
        marathi: 'परीक्षा',
      },
      examples: {
        english: ['Exam schedules', 'Results', 'Hall tickets'],
        hindi: ['परीक्षा समय-सारणी', 'परिणाम', 'हॉल टिकट'],
        marathi: ['परीक्षा वेळापत्रक', 'निकाल', 'हॉल तिकीट'],
      }
    },
    {
      icon: BookOpen,
      title: {
        english: 'Library',
        hindi: 'पुस्तकालय',
        marathi: 'ग्रंथालय',
      },
      examples: {
        english: ['Library timings', 'Book availability', 'Digital resources'],
        hindi: ['पुस्तकालय समय', 'पुस्तक उपलब्धता', 'डिजिटल संसाधन'],
        marathi: ['ग्रंथालय वेळा', 'पुस्तक उपलब्धता', 'डिजिटल संसाधने'],
      }
    },
    {
      icon: Home,
      title: {
        english: 'Hostel',
        hindi: 'छात्रावास',
        marathi: 'वसतिगृह',
      },
      examples: {
        english: ['Room availability', 'Mess facilities', 'Application process'],
        hindi: ['कमरे की उपलब्धता', 'मेस सुविधाएँ', 'आवेदन प्रक्रिया'],
        marathi: ['रूम उपलब्धता', 'मेस सुविधा', 'अर्ज प्रक्रिया'],
      }
    },
    {
      icon: Wifi,
      title: {
        english: 'Facilities',
        hindi: 'सुविधाएं',
        marathi: 'सुविधा',
      },
      examples: {
        english: ['WiFi access', 'Labs & equipment', 'Sports facilities'],
        hindi: ['वाई-फाई एक्सेस', 'लैब और उपकरण', 'खेल सुविधाएँ'],
        marathi: ['वाय-फाय प्रवेश', 'प्रयोगशाळा आणि उपकरणे', 'क्रीडा सुविधा'],
      }
    }
  ];

  return (
    <div className="py-24 bg-white" id="topics">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            {headings.title[language]}
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            {headings.subtitle[language]}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {topics.map((topic, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 border border-gray-200 hover:border-blue-300 hover:shadow-lg transition-all"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-blue-600 text-white rounded-xl flex items-center justify-center flex-shrink-0">
                  <topic.icon size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">
                    {topic.title[language]}
                  </h3>
                </div>
              </div>

              <ul className="space-y-2">
                {topic.examples[language].map((example, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-gray-600">
                    <span className="text-blue-600 mt-1">•</span>
                    <span>{example}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
