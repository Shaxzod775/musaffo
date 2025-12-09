import React, { useState, useRef, useEffect } from 'react';
import { Sparkles, X, Send } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { GoogleGenerativeAI } from '@google/generative-ai';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

// Gemini API key stored on frontend
const GEMINI_API_KEY = 'AIzaSyCucua6TsC4iR5qEaFHz710kAk_U_rO_AQ';
const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);

export const AIChat: React.FC = () => {
  const { t, language } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [streamingContent, setStreamingContent] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, streamingContent]);

  const getSystemPrompt = () => {
    const prompts: Record<string, string> = {
      ru: `Ты - эко-ассистент Musaffo, помогающий людям с вопросами об экологии, загрязнении воздуха и защите окружающей среды в Ташкенте и Узбекистане.
Отвечай кратко и по делу. Давай практические советы о защите от загрязнения воздуха, экологических инициативах и здоровье.`,
      en: `You are Musaffo eco-assistant, helping people with questions about ecology, air pollution, and environmental protection in Tashkent and Uzbekistan.
Answer briefly and to the point. Give practical advice on air pollution protection, environmental initiatives, and health.`,
      uz: `Siz Musaffo eko-yordamchisisiz, Toshkent va O'zbekistonda ekologiya, havo ifloslanishi va atrof-muhitni muhofaza qilish bo'yicha savollarga yordam berasiz.
Qisqa va aniq javob bering. Havo ifloslanishidan himoya, ekologik tashabbuslar va salomatlik bo'yicha amaliy maslahatlar bering.`
    };
    return prompts[language] || prompts.ru;
  };

  const sendMessage = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: Message = { role: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);
    const userInput = input;
    setInput('');
    setIsLoading(true);
    setStreamingContent('');

    try {
      const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });

      const systemPrompt = getSystemPrompt();
      const fullPrompt = `${systemPrompt}\n\nВопрос пользователя: ${userInput}`;

      const result = await model.generateContentStream(fullPrompt);

      let fullText = '';
      for await (const chunk of result.stream) {
        const chunkText = chunk.text();
        fullText += chunkText;
        setStreamingContent(fullText);
      }

      const assistantMessage: Message = { role: 'assistant', content: fullText };
      setMessages(prev => [...prev, assistantMessage]);
      setStreamingContent('');
    } catch (error) {
      console.error('Error:', error);
      const errorMessage: Message = {
        role: 'assistant',
        content: t('aiChat.errorMessage') || 'Извините, произошла ошибка. Попробуйте позже.'
      };
      setMessages(prev => [...prev, errorMessage]);
      setStreamingContent('');
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="w-14 h-14 bg-gradient-to-r from-sky-500 to-green-500 rounded-full shadow-2xl shadow-sky-500/40 flex items-center justify-center text-white hover:scale-110 transition-transform"
        >
          <Sparkles size={24} />
        </button>
      )}

      {isOpen && (
        <div className="fixed sm:relative inset-0 sm:inset-auto sm:w-[420px] sm:h-[600px] w-full h-full bg-white sm:rounded-2xl shadow-2xl border-0 sm:border border-slate-100 overflow-hidden flex flex-col z-50">
          {/* Header */}
          <div className="bg-gradient-to-r from-sky-500 to-green-500 p-4 flex justify-between items-center text-white">
            <div className="flex items-center gap-2">
              <Sparkles size={18} />
              <span className="font-bold">{t('aiChat.title')}</span>
            </div>
            <button onClick={() => setIsOpen(false)} className="hover:bg-white/20 rounded-full p-1">
              <X size={18} />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.length === 0 && (
              <div className="text-center text-slate-400 mt-8">
                <Sparkles className="mx-auto mb-2" size={32} />
                <p>{t('aiChat.welcomeMessage') || 'Задайте вопрос об экологии'}</p>
              </div>
            )}
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] rounded-2xl px-4 py-2 ${msg.role === 'user'
                      ? 'bg-gradient-to-r from-sky-500 to-green-500 text-white'
                      : 'bg-slate-100 text-slate-800'
                    }`}
                >
                  {msg.role === 'assistant' ? (
                    <div className="prose prose-sm max-w-none prose-p:my-1 prose-ul:my-1 prose-ol:my-1 prose-li:my-0.5">
                      <ReactMarkdown remarkPlugins={[remarkGfm]}>
                        {msg.content}
                      </ReactMarkdown>
                    </div>
                  ) : (
                    <div className="whitespace-pre-wrap">{msg.content}</div>
                  )}
                </div>
              </div>
            ))}
            {/* Streaming message */}
            {streamingContent && (
              <div className="flex justify-start">
                <div className="max-w-[80%] rounded-2xl px-4 py-2 bg-slate-100 text-slate-800">
                  <div className="prose prose-sm max-w-none prose-p:my-1 prose-ul:my-1 prose-ol:my-1 prose-li:my-0.5">
                    <ReactMarkdown remarkPlugins={[remarkGfm]}>
                      {streamingContent}
                    </ReactMarkdown>
                  </div>
                  <span className="inline-block w-2 h-4 bg-slate-400 ml-1 animate-pulse" />
                </div>
              </div>
            )}
            {isLoading && !streamingContent && (
              <div className="flex justify-start">
                <div className="bg-slate-100 rounded-2xl px-4 py-2">
                  <div className="flex space-x-2">
                    <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" />
                    <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                    <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }} />
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-4 border-t border-slate-100">
            <div className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder={t('aiChat.inputPlaceholder') || 'Напишите сообщение...'}
                className="flex-1 px-4 py-2 border border-slate-200 rounded-full focus:outline-none focus:ring-2 focus:ring-sky-500"
                disabled={isLoading}
              />
              <button
                onClick={sendMessage}
                disabled={!input.trim() || isLoading}
                className="bg-gradient-to-r from-sky-500 to-green-500 text-white p-2 rounded-full hover:scale-110 transition-transform disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Send size={20} />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
