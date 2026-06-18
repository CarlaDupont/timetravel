import { useState, useRef, useEffect } from 'react';
import { MessageCircle, Send, X, Bot, User, Sparkles } from 'lucide-react';
import { quickQuestions, ChatMessage } from '../data';
import { getBotResponse, createBotMessage, createUserMessage } from '../chatbot';

export default function ChatbotWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    createBotMessage('Bonjour ! Je suis **Chronos**, votre conseiller en voyage temporel chez TimeTravel Agency. Comment puis-je vous aider ?'),
  ]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, typing]);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 200);
  }, [open]);

  function send(text: string) {
    if (!text.trim()) return;
    setMessages((prev) => [...prev, createUserMessage(text)]);
    setInput('');
    setTyping(true);
    setTimeout(() => {
      setMessages((prev) => [...prev, createBotMessage(getBotResponse(text))]);
      setTyping(false);
    }, 700 + Math.random() * 500);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    send(input);
  }

  function renderText(text: string) {
    return text.split('\n').map((line, i, arr) => (
      <span key={i}>
        {line.split('**').map((part, j) =>
          j % 2 === 1 ? <span key={j} className="font-semibold text-white">{part}</span> : part
        )}
        {i < arr.length - 1 && <br />}
      </span>
    ));
  }

  return (
    <>
      <button
        onClick={() => setOpen(!open)}
        className={`fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full flex items-center justify-center shadow-xl transition-all duration-300 cursor-pointer ${open ? 'bg-dark-700 border border-white/20' : 'bg-gradient-to-br from-neon-purple to-neon-blue hover:scale-110 animate-pulse-glow'}`}
        aria-label={open ? 'Fermer' : 'Ouvrir Chronos'}
      >
        {open ? <X className="w-6 h-6 text-white" /> : <MessageCircle className="w-6 h-6 text-white" />}
      </button>

      <div className={`fixed bottom-24 right-6 z-50 w-[92vw] max-w-sm transition-all duration-300 ${open ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 translate-y-4 pointer-events-none'}`}>
        <div className="glass-dark rounded-2xl shadow-2xl overflow-hidden border border-white/10 flex flex-col" style={{ maxHeight: '72vh' }}>
          {/* Header */}
          <div className="flex items-center gap-3 px-5 py-4 border-b border-white/10 flex-shrink-0">
            <div className="relative w-10 h-10 rounded-full bg-gradient-to-br from-neon-purple to-neon-blue flex items-center justify-center">
              <Bot className="w-5 h-5 text-white" />
              <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-emerald-400 border-2 border-dark-800" />
            </div>
            <div>
              <h3 className="font-semibold text-white text-sm">Chronos</h3>
              <p className="text-xs text-white/40">Assistant IA — en ligne</p>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-hide">
            {messages.map((msg) => (
              <div key={msg.id} className={`flex gap-2.5 ${msg.sender === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${msg.sender === 'bot' ? 'bg-gradient-to-br from-neon-purple to-neon-blue' : 'bg-white/10'}`}>
                  {msg.sender === 'bot' ? <Bot className="w-4 h-4 text-white" /> : <User className="w-4 h-4 text-white/70" />}
                </div>
                <div className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${msg.sender === 'bot' ? 'bg-white/5 text-white/80 border border-white/10' : 'bg-neon-purple/20 text-white border border-neon-purple/30'}`}>
                  {renderText(msg.text)}
                </div>
              </div>
            ))}
            {typing && (
              <div className="flex gap-2.5">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-neon-purple to-neon-blue flex items-center justify-center">
                  <Bot className="w-4 h-4 text-white" />
                </div>
                <div className="bg-white/5 border border-white/10 rounded-2xl px-4 py-3">
                  <div className="flex gap-1">
                    {[0, 150, 300].map((delay) => (
                      <div key={delay} className="w-2 h-2 rounded-full bg-white/40 animate-bounce" style={{ animationDelay: `${delay}ms` }} />
                    ))}
                  </div>
                </div>
              </div>
            )}
            <div ref={endRef} />
          </div>

          {/* Quick questions */}
          <div className="px-4 pt-3 pb-1 flex flex-wrap gap-2 flex-shrink-0">
            {quickQuestions.map((q) => (
              <button key={q} onClick={() => send(q)} className="flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-medium bg-white/5 text-white/60 border border-white/10 hover:bg-neon-purple/20 hover:border-neon-purple/40 hover:text-white transition-all cursor-pointer">
                <Sparkles className="w-3 h-3" />
                {q}
              </button>
            ))}
          </div>

          {/* Input */}
          <form onSubmit={handleSubmit} className="flex items-center gap-2 px-4 py-3 border-t border-white/10 flex-shrink-0">
            <input ref={inputRef} type="text" value={input} onChange={(e) => setInput(e.target.value)} placeholder="Posez votre question..." className="flex-1 bg-transparent text-white text-sm placeholder-white/30 outline-none" />
            <button type="submit" disabled={!input.trim()} className="w-9 h-9 rounded-full flex items-center justify-center bg-neon-purple/20 text-neon-purple hover:bg-neon-purple/30 disabled:opacity-30 disabled:cursor-not-allowed transition-all cursor-pointer">
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </>
  );
}
