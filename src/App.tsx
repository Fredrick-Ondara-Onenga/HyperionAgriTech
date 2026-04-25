/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronDown, 
  Menu, 
  X, 
  Globe, 
  Send, 
  Mic, 
  Search, 
  Plus, 
  MessageSquare, 
  Clock, 
  History,
  Trash2,
  Pin,
  Download,
  CheckCircle2,
  AlertTriangle,
  HeartPulse,
  Sprout,
  Milk,
  Bird,
  Settings,
  ChevronRight,
  ArrowRight,
  ExternalLink,
  ChevronUp,
  Filter
} from 'lucide-react';
import { GoogleGenAI } from "@google/genai";
import { TRANSLATIONS, RESOURCES, INITIAL_CHAT, KEYWORD_RESPONSES } from './data';
import { ChatThread, ChatMessage, Resource, AnimalType } from './types';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export default function App() {
  const [lang, setLang] = useState<'en' | 'sw'>('en');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isAdvisorOpen, setIsAdvisorOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeTab, setActiveTab] = useState('home');
  const [chatHistory, setChatHistory] = useState<ChatThread[]>([]);
  const [activeChatId, setActiveChatId] = useState<string | null>(null);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [resourceFilter, setResourceFilter] = useState({ search: '', category: 'All' });
  const [animalContext, setAnimalContext] = useState<AnimalType>('cattle');

  const t = TRANSLATIONS[lang];
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Initialize data
  useEffect(() => {
    const saved = localStorage.getItem('livestock_chats');
    if (saved) {
      setChatHistory(JSON.parse(saved));
    } else {
      const initial = [INITIAL_CHAT];
      setChatHistory(initial);
      localStorage.setItem('livestock_chats', JSON.stringify(initial));
    }
    setActiveChatId('demo-1');
  }, []);

  // Sync scroll
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatHistory, isTyping]);

  const toggleLang = () => setLang(l => l === 'en' ? 'sw' : 'en');

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 72;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      setActiveTab(id);
      setIsMenuOpen(false);
    }
  };

  const handleSendMessage = async () => {
    if (!inputValue.trim() || !activeChatId) return;

    const currentChat = chatHistory.find(c => c.id === activeChatId);
    if (!currentChat) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: inputValue,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    const updatedHistory = chatHistory.map(c => 
      c.id === activeChatId ? { ...c, messages: [...c.messages, userMessage] } : c
    );
    setChatHistory(updatedHistory);
    localStorage.setItem('livestock_chats', JSON.stringify(updatedHistory));
    setInputValue('');
    setIsTyping(true);

    // AI Logic
    try {
      const messages = currentChat.messages.map(m => ({
        role: m.role === 'user' ? 'user' : 'model',
        parts: [{ text: m.content }]
      }));

      // Append latest user message
      messages.push({
        role: 'user',
        parts: [{ text: inputValue }]
      });

      const systemInstruction = `You are an expert Livestock Advisor for East African smallholder farmers. 
Your goal is to provide practical, actionable, and accurate veterinary and productivity advice.
Context:
- Primary animals: Cattle, Goats, Poultry.
- Region: East Africa (Kenya, Tanzania, Uganda, etc.).
- Tone: Professional, empathetic, and clear.
- Languages: English and Swahili.
- Constraints: Farmers often have limited resources; suggest accessible solutions alongside clinical ones.
- Safety: If a condition sounds life-threatening or zoonotic (dangerous to humans), urgently recommend contacting a local veterinarian or animal health assistant.
Current Animal context: ${animalContext}.
User Language: ${lang}.
Please reply in the user's language (${lang === 'en' ? 'English' : 'Kiswahili'}).`;

      const result = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: messages as any,
        config: {
          systemInstruction: systemInstruction,
          temperature: 0.7,
        }
      });

      const aiResponseText = result.text || (lang === 'en' ? "I'm sorry, I couldn't process that. Please try again." : "Samahani, sikuweza kushughulikia hilo. Tafadhali jaribu tena.");

      const aiResponseMessage: ChatMessage = {
        id: Date.now().toString(),
        role: 'assistant',
        content: aiResponseText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      const finalHistory = updatedHistory.map(c => 
        c.id === activeChatId ? { ...c, messages: [...c.messages, aiResponseMessage] } : c
      );
      setChatHistory(finalHistory);
      localStorage.setItem('livestock_chats', JSON.stringify(finalHistory));
    } catch (error) {
      console.error("AI Error:", error);
      const errorMessage: ChatMessage = {
        id: Date.now().toString(),
        role: 'assistant',
        content: lang === 'en' ? "Connection error. Please check your network and try again." : "Hitilafu ya muunganisho. Tafadhali angalia mtandao wako na ujaribu tena.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      const errorHistory = updatedHistory.map(c => 
        c.id === activeChatId ? { ...c, messages: [...c.messages, errorMessage] } : c
      );
      setChatHistory(errorHistory);
    } finally {
      setIsTyping(false);
    }
  };

  const startNewChat = () => {
    const newChat: ChatThread = {
      id: Date.now().toString(),
      title: 'New Conversation',
      animalType: animalContext,
      lastUpdate: 'Just now',
      messages: []
    };
    const updated = [newChat, ...chatHistory];
    setChatHistory(updated);
    setActiveChatId(newChat.id);
    localStorage.setItem('livestock_chats', JSON.stringify(updated));
  };

  const deleteChat = (id: string) => {
    const updated = chatHistory.filter(c => c.id !== id);
    setChatHistory(updated);
    if (activeChatId === id) setActiveChatId(updated[0]?.id || null);
    localStorage.setItem('livestock_chats', JSON.stringify(updated));
  };

  const activeChat = chatHistory.find(c => c.id === activeChatId);

  const filteredResources = RESOURCES.filter(r => {
    const matchesSearch = r.title.toLowerCase().includes(resourceFilter.search.toLowerCase());
    const matchesCategory = resourceFilter.category === 'All' || r.category === resourceFilter.category;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen">
      {/* 1. Header */}
      <nav className={`fixed top-0 left-0 right-0 z-50 h-[72px] transition-all duration-300 ${scrolled ? 'bg-cream-white/80 backdrop-blur-xl border-b border-white/5' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer group" onClick={() => scrollTo('home')}>
            <div className="w-10 h-10 bg-gradient-to-br from-amber-200 to-amber-500 rounded-xl flex items-center justify-center text-black font-bold shadow-lg shadow-amber-500/20 group-hover:scale-110 transition-transform">
              <Sprout size={24} />
            </div>
            <span className="font-bold text-lg text-deep-charcoal hidden sm:block tracking-wide">Livestock Smart Advisor</span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            {['home', 'animals', 'advisor', 'resources', 'about', 'contact'].map(item => (
              <button 
                key={item}
                onClick={() => scrollTo(item)}
                className={`text-[13px] font-medium uppercase tracking-[0.15em] transition-colors relative pb-1 ${activeTab === item ? 'text-accent-amber' : 'text-slate-400 hover:text-white'}`}
              >
                {t.nav[item as keyof typeof t.nav]}
                {activeTab === item && (
                  <motion.div layoutId="underline" className="absolute bottom-0 left-0 right-0 h-0.5 bg-accent-amber shadow-[0_0_8px_rgba(245,158,11,0.5)]" />
                )}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <button 
              onClick={toggleLang}
              className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/10 bg-white/5 text-[10px] font-bold uppercase tracking-widest hover:border-accent-amber/50 transition-colors"
            >
              <Globe size={12} />
              {lang === 'en' ? 'EN | sw' : 'en | SW'}
            </button>
            <button 
              onClick={() => setIsAdvisorOpen(true)}
              className="hidden sm:flex items-center gap-1 bg-accent-amber text-black px-6 py-2.5 rounded-full font-bold text-sm hover:bg-amber-400 transition-all shadow-xl shadow-amber-500/20"
            >
              {t.nav.openAdvisor}
            </button>
            <button className="md:hidden p-2 text-slate-400 hover:text-white" onClick={() => setIsMenuOpen(true)}>
              <Menu size={24} />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 z-[60]"
              onClick={() => setIsMenuOpen(false)}
            />
            <motion.div 
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              className="fixed top-0 left-0 bottom-0 w-[280px] bg-[#0F0F10] z-70 shadow-2xl p-6 border-r border-white/5"
            >
              <div className="flex justify-between items-center mb-12">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-gradient-to-br from-amber-200 to-amber-500 rounded flex items-center justify-center text-black font-bold">
                    <Sprout size={18} />
                  </div>
                  <span className="font-bold text-white tracking-wide">{lang === 'en' ? 'Advisor' : 'Mshauri'}</span>
                </div>
                <button onClick={() => setIsMenuOpen(false)} className="p-2 text-slate-400">
                  <X size={20} />
                </button>
              </div>
              <div className="flex flex-col gap-6">
                {['home', 'animals', 'advisor', 'resources', 'about', 'contact'].map(item => (
                  <button 
                    key={item}
                    onClick={() => scrollTo(item)}
                    className="text-left text-lg font-light text-slate-300 hover:text-accent-amber transition-colors uppercase tracking-widest"
                  >
                    {t.nav[item as keyof typeof t.nav]}
                  </button>
                ))}
              </div>
              <div className="absolute bottom-10 left-6 right-6">
                <button 
                  onClick={() => setIsAdvisorOpen(true)}
                  className="w-full bg-accent-amber text-black py-4 rounded-xl font-bold shadow-lg shadow-amber-500/20"
                >
                  {t.nav.openAdvisor}
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* 2. Hero */}
      <section id="home" className="relative min-h-screen flex items-center pt-[72px]">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1500595046743-cd271d694d30?w=1800" className="w-full h-full object-cover" alt="African cattle at sunrise" />
          <div className="absolute inset-0 bg-gradient-to-br from-deep-charcoal/65 via-primary-green/50 to-accent-amber/30" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center py-20">
          <div className="lg:col-span-12 flex flex-col items-center text-center gap-10">
            <span className="bg-white/5 border border-white/10 px-4 py-1.5 rounded-full text-[10px] font-bold text-accent-amber uppercase tracking-[0.2em] backdrop-blur-sm">
              {t.hero.badge}
            </span>
            <h1 className="text-5xl sm:text-7xl font-extralight text-white leading-tight max-w-4xl tracking-tight">
              {t.hero.headline.split(' ')[0]} {t.hero.headline.split(' ')[1]} <span className="font-bold italic text-accent-amber">{t.hero.headline.split(' ')[2]}</span>, {t.hero.headline.split(' ').slice(3).join(' ')}
            </h1>
            <p className="font-serif italic text-xl sm:text-2xl text-slate-400 leading-relaxed max-w-2xl">
              {t.hero.subheadline}
            </p>
            <p className="text-lg text-slate-500 max-w-xl font-light">
              {t.hero.body}
            </p>
            <div className="flex flex-col sm:flex-row gap-6 w-full sm:w-auto">
              <button onClick={() => setIsAdvisorOpen(true)} className="bg-accent-amber text-black px-10 py-5 rounded-full font-bold text-lg hover:bg-amber-400 transition-all flex items-center justify-center gap-2 group shadow-2xl shadow-amber-500/30">
                {t.hero.cta1}
              </button>
              <button onClick={() => scrollTo('animals')} className="bg-white/5 border border-white/10 text-white px-10 py-5 rounded-full font-medium text-lg hover:bg-white/10 transition-all flex items-center justify-center">
                {t.hero.cta2}
              </button>
            </div>
            <div className="flex flex-wrap justify-center gap-12 pt-12 border-t border-white/5 w-full max-w-4xl">
              <div className="flex flex-col items-center">
                <span className="text-3xl font-extralight text-accent-amber">12,000+</span>
                <span className="text-[10px] uppercase tracking-widest text-slate-500 mt-2">{lang === 'en' ? 'Farmers Helped' : 'Wakulima Waliotiwa'}</span>
              </div>
              <div className="flex flex-col items-center">
                <span className="text-3xl font-extralight text-accent-amber">3</span>
                <span className="text-[10px] uppercase tracking-widest text-slate-500 mt-2">{lang === 'en' ? 'Animal Types' : 'Aina za Wanyama'}</span>
              </div>
              <div className="flex flex-col items-center">
                <span className="text-3xl font-extralight text-accent-amber">98%</span>
                <span className="text-[10px] uppercase tracking-widest text-slate-500 mt-2">{lang === 'en' ? 'Satisfaction rate' : 'Kiwango cha kuridhika'}</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 hidden lg:block">
            <div className="glass p-8 rounded-[24px] shadow-2xl">
              <div className="flex justify-between items-center mb-6">
                <span className="text-xs font-bold text-white/60 uppercase tracking-widest">💬 Live Advisor Preview</span>
                <div className="flex gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
                  <div className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                  <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
                </div>
              </div>
              <div className="space-y-6">
                <div className="flex flex-col items-end gap-2">
                  <div className="bg-primary-green text-white p-4 rounded-2xl rounded-tr-none text-sm max-w-[85%]">
                    My goat is limping on its front leg
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary-green flex items-center justify-center text-white ring-4 ring-primary-green/20 shrink-0">
                    <Bird size={16} />
                  </div>
                  <div className="bg-white/90 p-4 rounded-2xl rounded-tl-none text-sm text-deep-charcoal shadow-lg">
                    This could be foot rot, hoof injury, or joint infection. Check the hoof for foul smell or swelling...
                  </div>
                </div>
                <div className="flex gap-2 p-2">
                  <div className="w-2 h-2 rounded-full bg-white/40 animate-bounce" style={{ animationDelay: '0ms' }} />
                  <div className="w-2 h-2 rounded-full bg-white/40 animate-bounce" style={{ animationDelay: '200ms' }} />
                  <div className="w-2 h-2 rounded-full bg-white/40 animate-bounce" style={{ animationDelay: '400ms' }} />
                </div>
              </div>
              <button 
                onClick={() => setIsAdvisorOpen(true)}
                className="mt-8 w-full flex items-center justify-center gap-2 text-accent-amber font-bold text-sm hover:underline"
              >
                Try it yourself <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Stats Bar */}
      <section className="bg-[#0F0F10] py-24 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 lg:grid-cols-4 gap-12">
          {[
            { n: '12,847', label: t.stats.farmers },
            { n: '98%', label: t.stats.advice },
            { n: '3', label: t.stats.types },
            { n: '< 2s', label: t.stats.response },
          ].map((stat, i) => (
            <div key={i} className="flex flex-col items-center text-center gap-3">
              <span className="text-4xl md:text-6xl font-extralight text-accent-amber tracking-tight">{stat.n}</span>
              <span className="text-[10px] text-slate-500 font-bold uppercase tracking-[0.2em]">{stat.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Animal Knowledge Center */}
      <section id="animals" className="py-32 bg-cream-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
            <h2 className="text-4xl font-extralight text-white tracking-tight">{t.knowledge.title.split(',')[0]}, <span className="font-bold text-accent-amber">{t.knowledge.title.split(',')[1]}</span></h2>
            <p className="text-lg text-slate-400 font-light">{t.knowledge.subtitle}</p>
          </div>

          {/* Cattle Section */}
          <div id="cattle" className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-32">
            <div className="relative group">
              <img src="https://images.unsplash.com/photo-1570042225831-d98fa7577f1e?w=900" className="w-full h-[600px] object-cover rounded-3xl shadow-3xl grayscale-[20%] group-hover:grayscale-0 transition-all duration-700" alt="Cattle" />
              <div className="absolute inset-0 bg-accent-amber/5 rounded-3xl pointer-events-none" />
            </div>
            <div className="space-y-10">
              <span className="bg-white/5 border border-white/10 text-accent-amber px-5 py-2 rounded-full text-xs font-bold uppercase tracking-widest">{t.cattle.badge}</span>
              <h3 className="text-4xl font-light tracking-tight">{t.cattle.title}</h3>
              <p className="text-lg text-slate-400 leading-relaxed font-light">{t.cattle.desc}</p>
              
              <div className="space-y-4">
                {t.cattle.items.map((item: any, i: number) => (
                  <details key={i} className="group bg-[#0F0F10] rounded-2xl border border-white/5 overflow-hidden transition-all duration-300">
                    <summary className="p-6 flex justify-between items-center cursor-pointer font-medium text-slate-300 list-none uppercase text-xs tracking-widest">
                      {item.title}
                      <ChevronDown size={16} className="group-open:rotate-180 transition-transform text-accent-amber" />
                    </summary>
                    <div className="p-6 pt-0 text-slate-400 font-light border-t border-white/5 bg-white/[0.02] text-sm leading-relaxed">
                      {item.content}
                    </div>
                  </details>
                ))}
              </div>

              <button 
                onClick={() => { setAnimalContext('cattle'); setIsAdvisorOpen(true); }}
                className="bg-accent-amber text-black px-10 py-4 rounded-full font-bold hover:bg-amber-400 transition-all flex items-center gap-2 shadow-xl shadow-amber-500/10"
              >
                {t.cattle.cta} <ArrowRight size={18} />
              </button>
            </div>
          </div>

          {/* Goats Section */}
          <div id="goats" className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-32">
            <div className="lg:order-2">
              <img src="https://images.unsplash.com/photo-1524024973431-2ad916746881?w=900" className="w-full h-[600px] object-cover rounded-3xl shadow-3xl grayscale-[20%]" alt="Goats" />
            </div>
            <div className="space-y-10 lg:order-1">
              <span className="bg-white/5 border border-white/10 text-accent-amber px-5 py-2 rounded-full text-xs font-bold uppercase tracking-widest">{t.goats.badge}</span>
              <h3 className="text-4xl font-light tracking-tight">{t.goats.title}</h3>
              <p className="text-lg text-slate-400 leading-relaxed font-light">{t.goats.desc}</p>
              
              <div className="space-y-4">
                {t.goats.items.map((item: any, i: number) => (
                  <details key={i} className="group bg-[#0F0F10] rounded-2xl border border-white/5 overflow-hidden transition-all duration-300">
                    <summary className="p-6 flex justify-between items-center cursor-pointer font-medium text-slate-300 list-none uppercase text-xs tracking-widest">
                      {item.title}
                      <ChevronDown size={16} className="group-open:rotate-180 transition-transform text-accent-amber" />
                    </summary>
                    <div className="p-6 pt-0 text-slate-400 font-light border-t border-white/5 bg-white/[0.02] text-sm">
                      {item.content}
                    </div>
                  </details>
                ))}
              </div>

              <button 
                onClick={() => { setAnimalContext('goats'); setIsAdvisorOpen(true); }}
                className="bg-accent-amber text-black px-10 py-4 rounded-full font-bold hover:bg-amber-400 transition-all flex items-center gap-2 shadow-xl shadow-amber-500/10"
              >
                {t.goats.cta} <ArrowRight size={18} />
              </button>
            </div>
          </div>

          {/* Poultry Section */}
          <div id="poultry" className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-0">
            <div>
              <img src="https://images.unsplash.com/photo-1612170153139-6f881ff067e0?w=900" className="w-full h-[600px] object-cover rounded-3xl shadow-3xl grayscale-[20%]" alt="Poultry" />
            </div>
            <div className="space-y-10">
              <span className="bg-white/5 border border-white/10 text-accent-amber px-5 py-2 rounded-full text-xs font-bold uppercase tracking-widest">{t.poultry.badge}</span>
              <h3 className="text-4xl font-light tracking-tight">{t.poultry.title}</h3>
              <p className="text-lg text-slate-400 leading-relaxed font-light">{t.poultry.desc}</p>
              
              <div className="space-y-4">
                {t.poultry.items.map((item: any, i: number) => (
                  <details key={i} className="group bg-[#0F0F10] rounded-2xl border border-white/5 overflow-hidden transition-all duration-300">
                    <summary className="p-6 flex justify-between items-center cursor-pointer font-medium text-slate-300 list-none uppercase text-xs tracking-widest">
                      {item.title}
                      <ChevronDown size={16} className="group-open:rotate-180 transition-transform text-accent-amber" />
                    </summary>
                    <div className="p-6 pt-0 text-slate-400 font-light border-t border-white/5 bg-white/[0.02] text-sm">
                      {item.content}
                    </div>
                  </details>
                ))}
              </div>

              <button 
                onClick={() => { setAnimalContext('poultry'); setIsAdvisorOpen(true); }}
                className="bg-accent-amber text-black px-10 py-4 rounded-full font-bold hover:bg-amber-400 transition-all flex items-center gap-2 shadow-xl shadow-amber-500/10"
              >
                {t.poultry.cta} <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 5. AI Advisor Panel */}
      <AnimatePresence>
        {isAdvisorOpen && (
          <motion.div 
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed inset-0 z-[100] bg-cream-white flex flex-col lg:flex-row"
          >
            {/* Sidebar */}
            <aside className="w-full lg:w-[320px] bg-[#0F0F10] flex flex-col border-r border-white/5 h-full">
              <div className="p-8 shrink-0 space-y-8">
                <div className="flex justify-between items-center text-white lg:hidden">
                  <span className="font-bold tracking-widest uppercase text-xs">Menu</span>
                  <button onClick={() => setIsAdvisorOpen(false)}><X size={24} /></button>
                </div>
                <div className="w-12 h-12 bg-gradient-to-br from-amber-200 to-amber-500 rounded-xl mb-4 shadow-lg shadow-amber-500/20 flex items-center justify-center text-black font-bold mx-auto lg:mx-0">
                  <Sprout size={24} />
                </div>
                <button 
                  onClick={startNewChat}
                  className="w-full py-4 bg-white/5 border border-white/10 text-white font-medium rounded-2xl flex items-center justify-center gap-3 hover:bg-white/10 transition-all uppercase text-[10px] tracking-[0.2em]"
                >
                  <Plus size={16} className="text-accent-amber" /> {t.advisor.newChat}
                </button>
              </div>
              
              <div className="flex-1 overflow-y-auto px-6 pb-6 space-y-8 scrollbar-hide">
                <div>
                   <label className="text-[10px] font-bold text-slate-600 uppercase tracking-widest mb-4 block">{lang === 'en' ? 'Recent Consultations' : 'Mazungumzo ya Hivi Karibuni'}</label>
                  <div className="space-y-3">
                    {chatHistory.map((chat) => (
                      <button 
                        key={chat.id}
                        onClick={() => setActiveChatId(chat.id)}
                        className={`w-full p-4 rounded-2xl flex items-start gap-4 text-left transition-all border group ${activeChatId === chat.id ? 'bg-white/10 border-white/10' : 'bg-transparent border-transparent hover:bg-white/5'}`}
                      >
                        <div className={`w-8 h-8 rounded-lg shrink-0 flex items-center justify-center text-[10px] font-bold italic ${chat.animalType === 'cattle' ? 'bg-emerald-500/10 text-emerald-500' : chat.animalType === 'goats' ? 'bg-blue-500/10 text-blue-500' : 'bg-amber-500/10 text-amber-500'}`}>
                          {chat.animalType.slice(0, 2).toUpperCase()}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="font-medium text-slate-200 text-sm truncate">{chat.title}</div>
                          <div className="text-[10px] text-slate-500 uppercase tracking-widest mt-1">{chat.lastUpdate}</div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-8 border-t border-white/5 bg-black/20">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-slate-800 border border-white/10" />
                  <div className="flex-1">
                    <div className="text-xs font-bold text-white uppercase tracking-widest">James Otieno</div>
                    <div className="text-[10px] text-slate-500 mt-0.5 uppercase tracking-widest">{lang === 'en' ? 'Premium Account' : 'Akaunti ya Malipo'}</div>
                  </div>
                </div>
              </div>
            </aside>

            {/* Chat Area */}
            <div className="flex-1 flex flex-col h-full bg-cream-white overflow-hidden relative">
              <header className="h-20 border-b border-white/5 px-10 flex items-center justify-between shrink-0">
                <div className="flex items-center gap-4">
                  <button className="lg:hidden p-2 -ml-2 text-slate-400" onClick={() => setIsAdvisorOpen(false)}><ArrowRight className="rotate-180" size={20} /></button>
                  <div>
                    <h2 className="text-xl font-light tracking-tight text-white">{activeChat?.title || (lang === 'en' ? 'System Terminal' : 'Kituo cha Mfumo')}</h2>
                    <p className="text-[10px] text-slate-500 uppercase font-bold tracking-[0.2em] mt-0.5">{lang === 'en' ? 'Advisor Core v4.2 · Secure Connection' : 'Kituo cha Mshauri v4.2 · Muunganisho Salama'}</p>
                  </div>
                </div>
                <button className="p-3 text-slate-500 bg-white/5 border border-white/10 rounded-full hover:text-white transition-all lg:flex hidden" onClick={() => setIsAdvisorOpen(false)}><X size={20} /></button>
              </header>

              <main className="flex-1 overflow-y-auto p-10 space-y-10 scroll-smooth pb-40">
                {activeChat?.messages.map((m) => (
                  <div key={m.id} className={`flex flex-col ${m.role === 'user' ? 'items-end' : 'items-start'} gap-4 w-full`}>
                    <div className={`flex gap-6 max-w-[85%] lg:max-w-[70%] ${m.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                      {m.role === 'assistant' && (
                        <div className="w-10 h-10 bg-gradient-to-br from-amber-200 to-amber-500 rounded-xl flex items-center justify-center text-black font-bold shrink-0 shadow-lg shadow-amber-500/20">
                          A
                        </div>
                      )}
                      <div className={`p-6 ${m.role === 'user' ? 'bg-accent-amber text-black rounded-3xl rounded-tr-none' : 'bg-[#0F0F10] border border-white/5 text-slate-300 rounded-3xl rounded-tl-none shadow-2xl'}`}>
                        <div className="text-[15px] leading-relaxed font-light tracking-wide">
                          {m.content}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
                {isTyping && (
                  <div className="flex gap-4 items-center opacity-50">
                    <div className="w-10 h-10 bg-white/5 rounded-xl animate-pulse" />
                    <div className="flex gap-1.5 px-6 py-4 bg-white/5 rounded-full border border-white/10">
                      <div className="w-1.5 h-1.5 rounded-full bg-accent-amber animate-bounce" style={{ animationDelay: '0ms' }} />
                      <div className="w-1.5 h-1.5 rounded-full bg-accent-amber animate-bounce" style={{ animationDelay: '150ms' }} />
                      <div className="w-1.5 h-1.5 rounded-full bg-accent-amber animate-bounce" style={{ animationDelay: '300ms' }} />
                    </div>
                  </div>
                )}
                <div ref={chatEndRef} />
              </main>

              <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-cream-white via-cream-white to-transparent">
                <div className="max-w-4xl mx-auto bg-[#0F0F10] border border-white/5 rounded-[32px] p-2 flex items-center gap-2 pr-4 shadow-3xl">
                  <select 
                    value={animalContext}
                    onChange={(e) => setAnimalContext(e.target.value as AnimalType)}
                    className="h-12 bg-white/5 border-none rounded-2xl px-4 text-[10px] font-bold uppercase tracking-widest text-accent-amber cursor-pointer focus:outline-none"
                  >
                    <option value="cattle">🐄 Cattle</option>
                    <option value="goats">🐐 Goats</option>
                    <option value="poultry">🐔 Poultry</option>
                  </select>
                  <input 
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                    placeholder={t.advisor.inputPlaceholder}
                    className="flex-1 bg-transparent border-none py-4 text-sm text-white placeholder:text-slate-600 focus:outline-none font-light tracking-wide"
                  />
                  <button 
                    onClick={handleSendMessage}
                    disabled={!inputValue.trim()}
                    className="w-12 h-12 bg-accent-amber text-black rounded-2xl flex items-center justify-center hover:bg-amber-400 disabled:opacity-30 disabled:grayscale transition-all"
                  >
                    <Send size={20} />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 6. How it works */}
      <section className="py-32 bg-[#0F0F10] border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-24">
            <h2 className="text-4xl font-extralight text-white tracking-tight mb-4 tracking-tight">{t.howItWorks.title.split(' ')[0]} <span className="font-bold text-accent-amber inline-block">{t.howItWorks.title.split(' ')[1]}</span> {t.howItWorks.title.split(' ').slice(2).join(' ')}</h2>
            <p className="text-slate-500 font-light tracking-[0.1em] uppercase text-[10px] font-bold">{t.howItWorks.subtitle}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16 relative">
            {t.howItWorks.steps.map((step: any, i: number) => (
              <div key={i} className="flex flex-col items-center text-center gap-8 relative z-10 px-8 group">
                <div className="w-24 h-24 bg-white/5 border border-white/10 rounded-[32px] flex items-center justify-center text-accent-amber shadow-2xl group-hover:scale-110 transition-transform duration-500">
                  {i === 0 ? <MessageSquare size={32} /> : i === 1 ? <HeartPulse size={32} /> : <CheckCircle2 size={32} />}
                </div>
                <div className="absolute -top-10 -right-4 text-[120px] font-bold text-white/5 select-none font-sans italic">{i+1}</div>
                <div className="space-y-4">
                  <h3 className={`text-sm font-bold uppercase tracking-[0.2em] ${i === 1 ? 'text-accent-amber' : 'text-white'}`}>{step.title}</h3>
                  <p className="text-[13px] text-slate-500 leading-relaxed font-light">{step.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Testimonials */}
      <section className="py-32 bg-cream-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 font-sans">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-extralight text-white tracking-tight mb-4">{t.testimonials.title.split(' ').slice(0, -1).join(' ')} <span className="font-bold text-accent-amber">{t.testimonials.title.split(' ').slice(-1)}</span></h2>
            <div className="flex justify-center gap-1.5 opacity-50">
              {[...Array(5)].map((_, i) => <div key={i} className="w-2 h-2 rounded-full bg-accent-amber" />)}
            </div>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {t.testimonials.items.map((test: any, i: number) => (
              <div key={i} className="bg-[#0F0F10] border border-white/5 p-10 rounded-[32px] flex flex-col gap-10 hover:border-accent-amber/50 transition-all duration-500 shadow-3xl">
                <div className="flex items-center gap-5">
                   <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 p-1">
                    <img src={i === 0 ? 'https://images.unsplash.com/photo-1589923188651-268a9765e432?w=600' : i === 1 ? 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=600' : 'https://images.unsplash.com/photo-1542444459-bb3d94014902?w=600'} className="w-full h-full rounded-xl object-cover grayscale opacity-60" alt={test.name} />
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-xs uppercase tracking-widest">{test.name}</h4>
                    <p className="text-[10px] text-slate-600 font-bold uppercase tracking-widest mt-1">{test.area}</p>
                  </div>
                </div>
                <p className="font-serif italic text-lg leading-relaxed text-slate-400">"{test.quote}"</p>
                <div className="pt-6 border-t border-white/5 mt-auto flex justify-between items-center">
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => <div key={i} className="w-1.5 h-1.5 rounded-full bg-accent-amber/40" />)}
                  </div>
                  <span className="text-[10px] text-accent-amber uppercase font-bold tracking-widest">{lang === 'en' ? 'Verified Resident' : 'Mkazi aliyethibitishwa'}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Resources Library */}
      <section id="resources" className="py-32 bg-cream-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row justify-between items-end gap-12 mb-20">
            <div className="max-w-xl">
              <h2 className="text-4xl font-extralight text-white tracking-tight mb-4">{t.resources.title.split(' ').slice(0, -2).join(' ')} <span className="font-bold text-accent-amber">{t.resources.title.split(' ').slice(-2).join(' ')}</span></h2>
              <p className="text-slate-500 font-light tracking-wide leading-relaxed">{t.resources.subtitle}</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto">
              <div className="relative flex-1">
                <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-600" size={16} />
                <input 
                   type="text" 
                  value={resourceFilter.search}
                  onChange={(e) => setResourceFilter(prev => ({ ...prev, search: e.target.value }))}
                  placeholder={t.resources.searchPlaceholder}
                  className="w-full bg-[#0F0F10] border border-white/5 text-white rounded-2xl py-4 pl-14 pr-6 focus:outline-none focus:border-accent-amber/50 placeholder:text-slate-700 text-sm tracking-wide"
                />
              </div>
              <div className="relative">
                <select 
                  value={resourceFilter.category}
                  onChange={(e) => setResourceFilter(prev => ({ ...prev, category: e.target.value }))}
                  className="appearance-none bg-[#0F0F10] border border-white/5 text-white rounded-2xl py-4 pl-6 pr-12 focus:outline-none focus:border-accent-amber/50 cursor-pointer font-medium text-xs uppercase tracking-widest"
                >
                  <option value="All">{t.resources.categories.all}</option>
                  <option value="Cattle">{t.resources.categories.cattle}</option>
                  <option value="Goats">{t.resources.categories.goats}</option>
                  <option value="Poultry">{t.resources.categories.poultry}</option>
                  <option value="All Animals">{t.resources.categories.general}</option>
                </select>
                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-accent-amber" size={14} />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredResources.map((res) => (
              <motion.div 
                layout
                key={res.id} 
                className="group p-8 rounded-[32px] border border-white/5 bg-[#0F0F10] hover:border-accent-amber/30 transition-all duration-500 shadow-2xl"
              >
                <div className="flex justify-between items-start mb-8">
                  <span className={`px-4 py-1.5 rounded-full text-[9px] font-bold uppercase tracking-[0.15em] border ${
                    res.category === 'Cattle' ? 'border-emerald-500/20 text-emerald-500 bg-emerald-500/5' :
                    res.category === 'Goats' ? 'border-blue-500/20 text-blue-500 bg-blue-500/5' :
                    res.category === 'Poultry' ? 'border-amber-500/20 text-amber-500 bg-amber-500/5' :
                    'border-slate-500/20 text-slate-500 bg-slate-500/5'
                  }`}>
                    {res.category}
                  </span>
                  <span className="text-[9px] font-bold text-slate-600 uppercase tracking-widest">{res.readTime}</span>
                </div>
                <h4 className="text-xl font-light text-white mb-4 group-hover:text-accent-amber transition-colors tracking-tight line-clamp-1">{res.title}</h4>
                <p className="text-sm text-slate-500 font-light leading-relaxed mb-10 line-clamp-2">{res.description}</p>
                <div className="flex items-center justify-between pt-8 border-t border-white/5 mt-auto">
                  <div className="flex gap-2">
                    <span className="text-[9px] font-bold px-2 py-0.5 bg-white/5 rounded text-slate-500 uppercase tracking-widest border border-white/5">{res.language}</span>
                    <span className="text-[9px] font-bold px-2 py-0.5 bg-white/5 rounded text-slate-500 uppercase tracking-widest border border-white/5">{res.difficulty}</span>
                  </div>
                  <button className="flex items-center gap-2 text-accent-amber font-bold text-xs uppercase tracking-widest hover:gap-3 transition-all">
                    Access <ArrowRight size={14} />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Footer */}
      <footer className="bg-[#0F0F10] text-white pt-32 pb-12 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
            <div className="space-y-10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-amber-200 to-amber-500 rounded-xl flex items-center justify-center text-black font-bold">
                  <Sprout size={24} />
                </div>
                <span className="font-bold text-lg tracking-wide uppercase text-xs">Advisor Core</span>
              </div>
              <p className="text-slate-500 leading-relaxed text-sm font-light">{t.footer.mission}</p>
              <div className="flex gap-4">
                {[1,2,3,4].map(i => (
                  <div key={i} className="w-10 h-10 rounded-xl border border-white/5 flex items-center justify-center hover:border-accent-amber hover:text-accent-amber transition-all cursor-pointer bg-white/5">
                    <ExternalLink size={16} />
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h5 className="font-bold mb-10 text-white/40 uppercase text-xs tracking-[0.2em]">{t.footer.navTitle}</h5>
              <ul className="space-y-4">
                {['home', 'animals', 'advisor', 'resources', 'about'].map(item => (
                   <li key={item}>
                    <button onClick={() => scrollTo(item)} className="text-slate-500 hover:text-accent-amber transition-colors text-sm font-light">{t.nav[item as keyof typeof t.nav]}</button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h5 className="font-bold mb-10 text-white/40 uppercase text-xs tracking-[0.2em]">{t.footer.sectorsTitle}</h5>
              <ul className="space-y-4 text-slate-500 text-sm font-light">
                <li><button onClick={() => scrollTo('cattle')} className="hover:text-accent-amber transition-colors">{lang === 'en' ? 'Bovine Health' : 'Afya ya Ng\'ombe'}</button></li>
                <li><button onClick={() => scrollTo('goats')} className="hover:text-accent-amber transition-colors">{lang === 'en' ? 'Caprine Optimization' : 'Uboreshaji wa Mbuzi'}</button></li>
                <li><button onClick={() => scrollTo('poultry')} className="hover:text-accent-amber transition-colors">{lang === 'en' ? 'Avian Bio-Security' : 'Usalama wa Ndege'}</button></li>
                <li className="hover:text-accent-amber cursor-pointer transition-colors">{lang === 'en' ? 'Nutrition Library' : 'Maktaba ya Lishe'}</li>
              </ul>
            </div>

            <div className="space-y-8">
              <h5 className="font-bold text-white/40 uppercase text-xs tracking-[0.2em]">{t.footer.hqTitle}</h5>
              <div className="space-y-4 text-sm text-slate-500 font-light">
                <p>{t.footer.location}</p>
                <p>advisory@livestock.tech</p>
                <div className="pt-6">
                  <span className="px-3 py-1 bg-accent-amber/10 border border-accent-amber/20 text-accent-amber rounded-full text-[10px] font-bold uppercase tracking-widest">{t.footer.opsActive}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center pt-12 border-t border-white/5 gap-6">
            <p className="text-[10px] text-slate-700 uppercase tracking-widest">{t.footer.copyright}</p>
            <div className="flex gap-8 text-[10px] text-slate-700 uppercase tracking-widest">
              <a href="#" className="hover:text-white transition-colors">{t.footer.privacy}</a>
              <a href="#" className="hover:text-white transition-colors">{t.footer.terms}</a>
            </div>
            <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="p-3 bg-white/5 border border-white/5 rounded-full hover:border-accent-amber transition-all text-slate-500">
              <ChevronUp size={20} />
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}

