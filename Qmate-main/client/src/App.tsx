import { useState } from 'react';
import { Conversation, Language, Message } from './types/chatbot';
import { ChatInterface } from './components/ChatInterface';
import { ConversationLogs } from './components/ConversationLogs';
import { LanguageSelector } from './components/LanguageSelector';
import { StudentInfoForm } from './components/StudentInfoForm';
import { Hero } from './components/Hero';
import { Features } from './components/Features';
import { HowItWorks } from './components/HowItWorks';
import { Topics } from './components/Topics';
import { LanguageShowcase } from './components/LanguageShowcase';
import { CTA } from './components/CTA';
import { Footer } from './components/Footer';
import { recognizeIntent, getGreeting } from './utils/intentRecognition';
import { MessageSquare, BarChart3 } from 'lucide-react';
import {Header} from "./components/Header";
import { translateText, detectLanguage } from './i18n/lingo';

// Map internal Language to ISO locale codes used by Lingo.dev
const languageToLocale: Record<Language, string> = {
	english: 'en',
	hindi: 'hi',
	marathi: 'mr',
};

// Simple UI labels per language for immediate visual feedback
const uiLabels = {
	subtitle: {
		english: '24/7 Multilingual Support',
		hindi: '24/7 बहुभाषी सहायता',
		marathi: '२४/७ बहुभाषिक सहाय्य',
	},
	chat: {
		english: 'Chat',
		hindi: 'चैट',
		marathi: 'चॅट',
	},
	analytics: {
		english: 'Analytics',
		hindi: 'एनालिटिक्स',
		marathi: 'विश्लेषण',
	},
} as const;

type View = 'landing' | 'chat' | 'admin';

function App() {
  const [view, setView] = useState<View>('landing');
  const [language, setLanguage] = useState<Language>('english');
  const [showInfoForm, setShowInfoForm] = useState(true);
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [currentConversation, setCurrentConversation] = useState<Conversation | null>(null);

  const startConversation = (studentName?: string, studentEmail?: string) => {
    const newConversation: Conversation = {
      id: crypto.randomUUID(),
      messages: [],
      language,
      status: 'active',
      requiresHuman: false,
      startedAt: new Date(),
      studentName,
      studentEmail
    };

    const baseGreeting = getGreeting(language);

    // Translate greeting through Lingo.dev (no-op if already in target), fallback to base on error
    const createGreeting = async (): Promise<Message> => {
    	const target = languageToLocale[language];
    	let translated = baseGreeting;
    	try {
    		translated = await translateText(baseGreeting, target);
    	} catch {
    		translated = baseGreeting;
    	}
    	return {
    		id: crypto.randomUUID(),
    		content: translated,
    		senderType: 'bot',
    		timestamp: new Date(),
    		language,
    		intent: 'greeting',
    		confidence: 1.0
    	};
    };

    // Fire-and-forget to avoid changing function signature
    void (async () => {
      const greetingMessage = await createGreeting();
      newConversation.messages.push(greetingMessage);
      setCurrentConversation(newConversation);
      setConversations(prev => [...prev, newConversation]);
      setShowInfoForm(false);
    })();
  };

  const handleSendMessage = (content: string) => {
    if (!currentConversation) return;

    const studentMessage: Message = {
      id: crypto.randomUUID(),
      content,
      senderType: 'student',
      timestamp: new Date(),
      language
    };

    // Detect message language and normalize text to English for intent recognition.
    const recognizeFromNormalized = async () => {
      let normalizedForIntent = content;
      try {
        const detected = await detectLanguage(content);
        // Only translate to English if not already English.
        if (detected && detected.toLowerCase() !== 'en') {
          normalizedForIntent = await translateText(content, 'en', detected);
        }
      } catch {
        // proceed with original content if detection/translation fails
        normalizedForIntent = content;
      }
      return recognizeIntent(normalizedForIntent, 'english');
    };

    // Translate bot response to the currently selected language using Lingo.dev
    const buildBotMessage = async (): Promise<Message> => {
      const intentResult = await recognizeFromNormalized();
      const target = languageToLocale[language];
      let responseText = intentResult.response;
      try {
        responseText = await translateText(intentResult.response, target);
      } catch {
        responseText = intentResult.response;
      }
      return {
        id: crypto.randomUUID(),
        content: responseText,
        senderType: 'bot',
        timestamp: new Date(),
        language,
        intent: intentResult.intent,
        confidence: intentResult.confidence
      };
    };

    void (async () => {
      const botMessage = await buildBotMessage();
      const updatedConversation = {
        ...currentConversation,
        messages: [...currentConversation.messages, studentMessage, botMessage]
      };

      setCurrentConversation(updatedConversation);
      setConversations(prev =>
        prev.map(conv => conv.id === updatedConversation.id ? updatedConversation : conv)
      );
    })();
  };

  const handleRequestHumanSupport = () => {
    if (!currentConversation) return;

    const supportMessages: Record<Language, string> = {
      english: "I've escalated your query to our human support team. A staff member will assist you shortly. Please describe your issue in detail.",
      hindi: "मैंने आपके प्रश्न को हमारी मानव सहायता टीम तक पहुंचा दिया है। एक कर्मचारी जल्द ही आपकी सहायता करेगा। कृपया अपनी समस्या का विस्तार से वर्णन करें।",
      marathi: "मी तुमची चौकशी आमच्या मानवी सहाय्य टीमकडे पाठवली आहे. एक कर्मचारी लवकरच तुम्हाला मदत करेल. कृपया तुमची समस्या तपशीलवार वर्णन करा."
    };

    const createSystemMessage = async (): Promise<Message> => {
      const target = languageToLocale[language];
      let text = supportMessages[language];
      try {
        text = await translateText(text, target);
      } catch {
        // keep default localized text as fallback
      }
      return {
        id: crypto.randomUUID(),
        content: text,
        senderType: 'bot',
        timestamp: new Date(),
        language
      };
    };

    void (async () => {
      const systemMessage = await createSystemMessage();
      const updatedConversation = {
        ...currentConversation,
        requiresHuman: true,
        status: 'escalated' as const,
        messages: [...currentConversation.messages, systemMessage]
      };

      setCurrentConversation(updatedConversation);
      setConversations(prev =>
        prev.map(conv => conv.id === updatedConversation.id ? updatedConversation : conv)
      );
    })();
  };

  const handleLanguageChange = (newLanguage: Language) => {
    setLanguage(newLanguage);
    if (currentConversation) {
      const langChangeMessages: Record<Language, string> = {
        english: "Language changed to English. How can I help you?",
        hindi: "भाषा हिंदी में बदल दी गई है। मैं आपकी कैसे मदद कर सकता हूं?",
        marathi: "भाषा मराठीमध्ये बदलली. मी तुम्हाला कशी मदत करू शकतो?"
      };

      const createLangMessage = async (): Promise<Message> => {
        const target = languageToLocale[newLanguage];
        let text = langChangeMessages[newLanguage];
        try {
          text = await translateText(text, target);
        } catch {
          // keep preset localized text
        }
        return {
          id: crypto.randomUUID(),
          content: text,
          senderType: 'bot',
          timestamp: new Date(),
          language: newLanguage
        };
      };

      void (async () => {
        const langMessage = await createLangMessage();
        const updatedConversation = {
          ...currentConversation,
          language: newLanguage,
          messages: [...currentConversation.messages, langMessage]
        };

        setCurrentConversation(updatedConversation);
        setConversations(prev =>
          prev.map(conv => conv.id === updatedConversation.id ? updatedConversation : conv)
        );
      })();
    }
  };

  const handleGetStarted = () => {
    setView('chat');
  };

  if (view === 'landing') {
    return (
      <div className="min-h-screen bg-white">
        <Header currentLanguage={language} onLanguageChange={handleLanguageChange} />
        <Hero onGetStarted={handleGetStarted} language={language} />
        <Features language={language} />
        <HowItWorks language={language} />
        <Topics language={language} />
        <LanguageShowcase />
        <CTA onGetStarted={handleGetStarted} language={language} />
        <Footer language={language} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <button
              onClick={() => setView('landing')}
              className="flex items-center gap-3 hover:opacity-80 transition-opacity"
            >
              <MessageSquare className="text-blue-600" size={32} />
              <div>
                <h1 className="text-xl font-bold text-gray-900">College Assistant</h1>
                <p className="text-xs text-gray-500">{uiLabels.subtitle[language]}</p>
              </div>
            </button>

            <div className="flex items-center gap-4">
              <LanguageSelector
                currentLanguage={language}
                onLanguageChange={handleLanguageChange}
              />

              <div className="flex gap-2">
                <button
                  onClick={() => setView('chat')}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
                    view === 'chat'
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <MessageSquare size={18} />
                  {uiLabels.chat[language]}
                </button>
                <button
                  onClick={() => setView('admin')}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
                    view === 'admin'
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <BarChart3 size={18} />
                  {uiLabels.analytics[language]}
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {view === 'chat' ? (
          showInfoForm ? (
            <div className="flex items-center justify-center min-h-[calc(100vh-200px)]">
              <StudentInfoForm
                onSubmit={(name, email) => startConversation(name, email)}
                onSkip={() => startConversation()}
                language={language}
              />
            </div>
          ) : currentConversation ? (
            <div className="bg-white rounded-xl shadow-lg h-[calc(100vh-200px)] overflow-hidden">
              <ChatInterface
                conversation={currentConversation}
                onSendMessage={handleSendMessage}
                onRequestHumanSupport={handleRequestHumanSupport}
                language={language}
              />
            </div>
          ) : null
        ) : (
          <ConversationLogs conversations={conversations} />
        )}
      </main>
    </div>
  );
}

export default App;
