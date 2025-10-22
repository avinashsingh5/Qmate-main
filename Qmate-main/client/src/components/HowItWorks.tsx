import { MessageCircle, Search, Zap, CheckCircle } from 'lucide-react';
import { Language } from '../types/chatbot';

interface HowItWorksProps {
  language: Language;
}

const headings = {
  title: {
    english: 'How It Works',
    hindi: 'यह कैसे काम करता है',
    marathi: 'हे कसे कार्य करते',
  },
  subtitle: {
    english: 'Getting started is simple and takes less than a minute',
    hindi: 'शुरू करना सरल है और एक मिनट से भी कम समय लेता है',
    marathi: 'सुरू करणे सोपे आहे आणि एका मिनिटापेक्षा कमी वेळ लागतो',
  },
} as const;

export function HowItWorks({ language }: HowItWorksProps) {
  const steps = [
    {
      icon: MessageCircle,
      title: {
        english: 'Start a Conversation',
        hindi: 'बातचीत शुरू करें',
        marathi: 'संभाषण सुरू करा',
      },
      description: {
        english: 'Choose your preferred language and start chatting with our AI assistant',
        hindi: 'अपनी पसंदीदा भाषा चुनें और हमारे एआई सहायक से बात करना शुरू करें',
        marathi: 'तुमची पसंतीची भाषा निवडा आणि आमच्या AI सहाय्यकाशी गप्पा मारायला सुरुवात करा',
      },
      color: 'bg-blue-600'
    },
    {
      icon: Search,
      title: {
        english: 'Ask Your Question',
        hindi: 'अपना प्रश्न पूछें',
        marathi: 'तुमचा प्रश्न विचारा',
      },
      description: {
        english: 'Type your query about admissions, fees, exams, or any college-related topic',
        hindi: 'प्रवेश, फीस, परीक्षाओं या किसी भी कॉलेज-संबंधित विषय के बारे में अपना प्रश्न टाइप करें',
        marathi: 'प्रवेश, फी, परीक्षा किंवा कोणत्याही कॉलेज-संबंधित विषयाबद्दल तुमचा प्रश्न टाइप करा',
      },
      color: 'bg-green-600'
    },
    {
      icon: Zap,
      title: {
        english: 'Get Instant Answers',
        hindi: 'तुरंत उत्तर प्राप्त करें',
        marathi: 'तत्काळ उत्तरे मिळवा',
      },
      description: {
        english: 'Our AI analyzes your question and provides accurate, relevant information',
        hindi: 'हमारा एआई आपके प्रश्न का विश्लेषण करता है और सटीक, प्रासंगिक जानकारी प्रदान करता है',
        marathi: 'आमचा AI तुमच्या प्रश्नाचे विश्लेषण करतो आणि अचूक, संबंधित माहिती प्रदान करतो',
      },
      color: 'bg-orange-600'
    },
    {
      icon: CheckCircle,
      title: {
        english: 'Get Help if Needed',
        hindi: 'आवश्यक होने पर सहायता प्राप्त करें',
        marathi: 'गरज असल्यास मदत घ्या',
      },
      description: {
        english: 'Request human support anytime if you need additional assistance',
        hindi: 'यदि आपको अतिरिक्त सहायता की आवश्यकता हो तो कभी भी मानव सहायता का अनुरोध करें',
        marathi: 'तुम्हाला अतिरिक्त मदतीची गरज असल्यास कोणत्याही वेळी मानवी सहाय्याची विनंती करा',
      },
      color: 'bg-purple-600'
    }
  ];

  return (
    <div className="py-24 bg-gray-50" id="how-it-works">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            {headings.title[language]}
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            {headings.subtitle[language]}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow h-full">
                <div className="flex items-center justify-center mb-6">
                  <div className={`w-16 h-16 ${step.color} text-white rounded-2xl flex items-center justify-center shadow-lg`}>
                    <step.icon size={32} />
                  </div>
                </div>

                <div className="absolute -top-4 -left-4 w-12 h-12 bg-gray-900 text-white rounded-full flex items-center justify-center text-xl font-bold shadow-lg">
                  {index + 1}
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-3 text-center">
                  {step.title[language]}
                </h3>

                <p className="text-gray-600 text-center leading-relaxed">
                  {step.description[language]}
                </p>
              </div>

              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-gray-300 transform -translate-y-1/2 z-0">
                  <div className="absolute right-0 top-1/2 transform -translate-y-1/2">
                    <div className="w-0 h-0 border-t-4 border-t-transparent border-l-8 border-l-gray-300 border-b-4 border-b-transparent"></div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
