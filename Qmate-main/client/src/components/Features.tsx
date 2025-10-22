import { Languages, Brain, Clock, Shield, BarChart3, UserCog } from 'lucide-react';
import { Language } from '../types/chatbot';

interface FeaturesProps {
  language: Language;
}

const headings = {
  title: {
    english: 'Powerful Features',
    hindi: 'शक्तिशाली विशेषताएं',
    marathi: 'शक्तिशाली वैशिष्ट्ये',
  },
  subtitle: {
    english: 'Everything you need to provide exceptional student support',
    hindi: 'उत्कृष्ट छात्र सहायता प्रदान करने के लिए आवश्यक सब कुछ',
    marathi: 'उत्कृष्ट विद्यार्थी सहाय्यता देण्यासाठी आवश्यक सर्व काही',
  },
} as const;

export function Features({ language }: FeaturesProps) {
  const features = [
    {
      icon: Languages,
      title: {
        english: 'Multilingual Support',
        hindi: 'बहुभाषी समर्थन',
        marathi: 'बहुभाषिक सहाय्य',
      },
      description: {
        english: 'Communicate in English, Hindi (हिंदी), and Marathi (मराठी) with seamless language switching',
        hindi: 'अंग्रेजी, हिंदी (हिंदी) और मराठी (मराठी) में सहज भाषा परिवर्तन के साथ बात करें',
        marathi: 'इंग्रजी, हिंदी (हिंदी) आणि मराठी (मराठी) मध्ये सुलभ भाषा बदलासह संवाद करा',
      },
      color: 'bg-blue-100 text-blue-600'
    },
    {
      icon: Brain,
      title: {
        english: 'Smart Intent Recognition',
        hindi: 'स्मार्ट इंटेंट पहचान',
        marathi: 'स्मार्ट इंटेंट ओळख',
      },
      description: {
        english: 'Advanced AI understands your questions and provides accurate, contextual responses',
        hindi: 'उन्नत एआई आपके प्रश्नों को समझता है और सटीक, संदर्भित उत्तर देता है',
        marathi: 'प्रगत AI तुमचे प्रश्न समजतो आणि अचूक, संदर्भानुरूप उत्तरे देतो',
      },
      color: 'bg-green-100 text-green-600'
    },
    {
      icon: Clock,
      title: {
        english: '24/7 Availability',
        hindi: '24/7 उपलब्धता',
        marathi: '२४/७ उपलब्धता',
      },
      description: {
        english: 'Get instant answers anytime, anywhere without waiting for office hours',
        hindi: 'कार्यालय समय की प्रतीक्षा किए बिना कभी भी, कहीं भी त्वरित उत्तर प्राप्त करें',
        marathi: 'कार्यालयीन वेळेची प्रतीक्षा न करता कधीही, कुठेही तत्काळ उत्तरे मिळवा',
      },
      color: 'bg-orange-100 text-orange-600'
    },
    {
      icon: UserCog,
      title: {
        english: 'Human Fallback Support',
        hindi: 'मानव सहायता',
        marathi: 'मानवी सहाय्य',
      },
      description: {
        english: 'Seamlessly escalate to human staff when you need personalized assistance',
        hindi: 'जब आपको व्यक्तिगत सहायता की आवश्यकता हो तो मानव स्टाफ को सहज रूप से बढ़ाएं',
        marathi: 'वैयक्तिक सहाय्याची गरज असल्यास मानव स्टाफकडे सहजतेने पाठवा',
      },
      color: 'bg-purple-100 text-purple-600'
    },
    {
      icon: BarChart3,
      title: {
        english: 'Conversation Analytics',
        hindi: 'वार्तालाप विश्लेषण',
        marathi: 'संवाद विश्लेषण',
      },
      description: {
        english: 'Track and analyze interactions to continuously improve support quality',
        hindi: 'समर्थन गुणवत्ता में सुधार के लिए इंटरैक्शन को ट्रैक और विश्लेषण करें',
        marathi: 'समर्थन गुणवत्तेत सुधार करण्यासाठी संवादांचे ट्रॅकिंग आणि विश्लेषण करा',
      },
      color: 'bg-pink-100 text-pink-600'
    },
    {
      icon: Shield,
      title: {
        english: 'Privacy Focused',
        hindi: 'गोपनीयता केंद्रित',
        marathi: 'गोपनीयतेवर लक्ष केंद्रित',
      },
      description: {
        english: 'Your data is secure. Use anonymously or optionally provide your details',
        hindi: 'आपका डेटा सुरक्षित है। गुमनाम रूप से उपयोग करें या वैकल्पिक रूप से अपनी विवरण दें',
        marathi: 'तुमचा डेटा सुरक्षित आहे. अज्ञातपणे वापरा किंवा पर्यायीपणे तुमची माहिती द्या',
      },
      color: 'bg-teal-100 text-teal-600'
    }
  ];

  return (
    <div id="features" className="py-24 bg-white">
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
          {features.map((feature, index) => (
            <div
              key={index}
              className="group bg-white rounded-2xl p-8 border border-gray-200 hover:border-blue-300 hover:shadow-xl transition-all duration-300"
            >
              <div className={`w-14 h-14 ${feature.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                <feature.icon size={28} />
              </div>

              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {feature.title[language]}
              </h3>

              <p className="text-gray-600 leading-relaxed">
                {feature.description[language]}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
