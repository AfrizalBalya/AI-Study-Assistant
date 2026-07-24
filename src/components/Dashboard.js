import React, { useState, useEffect } from 'react';
import { useAppStore, SUBJECTS } from '../store/useAppStore';
import { X, Sparkles, Key, Keyboard, HelpCircle, Sun, Moon } from 'lucide-react';

export function Dashboard() {
  const setView = useAppStore((state) => state.setView);
  const setSubject = useAppStore((state) => state.setSubject);
  const isDarkMode = useAppStore((state) => state.isDarkMode);
  const toggleDarkMode = useAppStore((state) => state.toggleDarkMode);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Scroll lock effect when modal is active
  useEffect(() => {
    if (isModalOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isModalOpen]);

  // Keyboard accessibility: Dismiss modal via Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isModalOpen) {
        setIsModalOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isModalOpen]);

  return (
    <div className="relative bg-background text-textMain min-h-screen flex flex-col items-center justify-center p-6 select-none transition-colors duration-300">
      
      {/* Theme Toggle Capsule Button */}
      <button 
        onClick={() => {
          document.documentElement.classList.toggle('dark');
          toggleDarkMode();
        }}
        className="absolute top-6 right-6 flex items-center gap-2 px-3 py-1.5 rounded-full border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-white/[0.05] hover:bg-gray-100 dark:hover:bg-white/[0.1] text-gray-600 dark:text-gray-300 transition-all text-xs font-medium cursor-pointer shadow-sm z-20"
        aria-label="Toggle theme"
      >
        {isDarkMode ? (
          <>
            <Sun size={14} className="text-yellow-500" />
            <span>Light Mode</span>
          </>
        ) : (
          <>
            <Moon size={14} className="text-slate-600" />
            <span>Dark Mode</span>
          </>
        )}
      </button>

      {/* Main Content Wrapper */}
      <div className="w-full max-w-4xl mx-auto text-center flex flex-col items-center justify-center px-4 py-16 relative z-10">
        
        {/* Minimal System Badge */}
        <div className="animate-fade-in-up delay-75 mb-8 flex items-center gap-2 px-4 py-1 rounded-full border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-white/[0.05] text-gray-500 dark:text-gray-400 text-xs font-medium tracking-wide">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span className="flex items-center gap-1">
            <Sparkles size={12} className="text-emerald-500 dark:text-emerald-400" /> SYSTEM READY
          </span>
        </div>

        {/* HERO SECTION */}
        <h1 className="text-3xl font-medium text-gray-800 dark:text-gray-200 animate-fade-in-up delay-100 select-none leading-snug mb-6">
          Ada yang bisa saya bantu hari ini?
        </h1>
        <p className="text-sm text-gray-400 dark:text-gray-400 font-normal tracking-normal max-w-2xl mx-auto animate-fade-in-up delay-150 mb-10">
          Platform pembelajaran berbasis AI yang fokus di Math, Science, Literasi, dan History.
        </p>

        <div className="flex flex-wrap justify-center gap-2.5 animate-fade-in-up delay-150">
          <button 
            onClick={() => { setSubject(SUBJECTS.MATH); setView('chat'); }}
            className="bg-gray-100 hover:bg-gray-200 text-gray-700 dark:bg-[#1e1e20] dark:hover:bg-[#2a2a2c] dark:text-gray-300 border border-transparent px-4 py-2.5 rounded-full text-sm font-normal cursor-pointer transition-all duration-200 shadow-sm"
          >
            🔢 Math
          </button>
          <button 
            onClick={() => { setSubject(SUBJECTS.SCIENCE); setView('chat'); }}
            className="bg-gray-100 hover:bg-gray-200 text-gray-700 dark:bg-[#1e1e20] dark:hover:bg-[#2a2a2c] dark:text-gray-300 border border-transparent px-4 py-2.5 rounded-full text-sm font-normal cursor-pointer transition-all duration-200 shadow-sm"
          >
            🧪 Science
          </button>
          <button 
            onClick={() => { setSubject(SUBJECTS.LITERATURE); setView('chat'); }}
            className="bg-gray-100 hover:bg-gray-200 text-gray-700 dark:bg-[#1e1e20] dark:hover:bg-[#2a2a2c] dark:text-gray-300 border border-transparent px-4 py-2.5 rounded-full text-sm font-normal cursor-pointer transition-all duration-200 shadow-sm"
          >
            📚 Literacy
          </button>
          <button 
            onClick={() => { setSubject(SUBJECTS.HISTORY); setView('chat'); }}
            className="bg-gray-100 hover:bg-gray-200 text-gray-700 dark:bg-[#1e1e20] dark:hover:bg-[#2a2a2c] dark:text-gray-300 border border-transparent px-4 py-2.5 rounded-full text-sm font-normal cursor-pointer transition-all duration-200 shadow-sm"
          >
            📜 History
          </button>
        </div>

        <div className="flex gap-3 justify-center animate-fade-in-up delay-200 mt-14">
          <button
            onClick={() => setView('chat')}
            className="bg-gray-900 text-white hover:bg-gray-700 dark:bg-white dark:text-gray-900 dark:hover:bg-gray-100 font-medium px-7 py-3 rounded-full transition-all duration-200 shadow-sm text-sm">
            Start Learning
          </button>
          <button
            onClick={() => setIsModalOpen(true)}
            className="text-gray-500 hover:text-gray-800 dark:text-gray-400 dark:hover:text-white px-5 py-3 font-medium transition-all duration-200 text-sm">
            How to Use
          </button>
        </div>
      </div>

      {/* Decorative Technical Status Footer */}
      <div className="animate-fade-in-up delay-300 absolute bottom-8 text-center text-[10px] text-gray-400 dark:text-slate-500/80 font-mono tracking-[0.2em] flex items-center gap-3">
        <span>CORE.v2.5_FLASH</span>
        <span className="w-1.5 h-1.5 rounded-full bg-cyan-500/40"></span>
        <span>SECURE END-TO-END</span>
      </div>

      {/* DOCUMENTATION MODAL POP-UP */}
      {isModalOpen && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in cursor-default"
          onClick={() => setIsModalOpen(false)}
        >
          {/* Modal Container */}
          <div 
            className="bg-white dark:bg-[#1e1e20] border border-gray-200 dark:border-white/10 rounded-3xl max-w-2xl w-full p-6 md:p-8 shadow-xl relative animate-scale-up overflow-hidden backdrop-blur-xl"
            onClick={(e) => e.stopPropagation()}
          >
            
            {/* Header Area */}
            <div className="flex items-center justify-between pb-5 border-b border-gray-100 dark:border-white/5 mb-6 shrink-0">
              <div className="flex items-center gap-3.5">
                <div className="p-2 rounded-xl bg-gray-100 dark:bg-white/10 text-gray-700 dark:text-gray-200">
                  <HelpCircle size={20} />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-gray-800 dark:text-white tracking-wide">Cara Pemakaian & Panduan</h2>
                  <p className="text-[10px] text-gray-400 dark:text-slate-500 font-mono tracking-wider">SYSTEM DOCUMENTATION // VER_1.0</p>
                </div>
              </div>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="p-2 rounded-full border border-gray-100 dark:border-white/5 hover:border-gray-200 dark:hover:border-white/10 bg-gray-50 dark:bg-white/[0.02] hover:bg-gray-100 dark:hover:bg-white/[0.08] text-gray-400 dark:text-slate-400 hover:text-gray-600 dark:hover:text-white transition-all cursor-pointer"
                aria-label="Close documentation modal"
              >
                <X size={16} />
              </button>
            </div>

            {/* Documentation Content */}
            <div className="space-y-5 max-h-[55vh] overflow-y-auto pr-2 sidebar-scroll">
              
              {/* Section 1: Mengenal AI Agent Anda */}
              <div className="flex gap-4 items-start p-4 rounded-2xl border border-gray-100 dark:border-white/5 bg-gray-50/50 dark:bg-white/[0.02] hover:border-gray-200 dark:hover:border-white/10 transition-all duration-300">
                <div className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 shrink-0">
                  <Sparkles size={18} />
                </div>
                <div className="space-y-1">
                  <h3 className="text-sm font-bold text-gray-800 dark:text-white tracking-wide">🤖 1. Mengenal AI Agent Anda</h3>
                  <p className="text-xs text-gray-600 dark:text-slate-400 leading-relaxed">
                    Aplikasi ini ditenagai oleh <strong className="text-cyan-600 dark:text-cyan-400">Gemini 2.5 Flash</strong>. Model AI didesain khusus secara personal untuk menemani proses pembelajaran Anda. AI ini tidak sekadar memberikan jawaban instan yang kaku, melainkan membimbing Anda memahami konsep secara langkah-demi-langkah (step-by-step) serta membuat kuis interaktif yang merangsang kemampuan berpikir kritis.
                  </p>
                </div>
              </div>

              {/* Section 2: Cara Mendapatkan & Memasang API Key */}
              <div className="flex gap-4 items-start p-4 rounded-2xl border border-gray-100 dark:border-white/5 bg-gray-50/50 dark:bg-white/[0.02] hover:border-gray-200 dark:hover:border-white/10 transition-all duration-300">
                <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 shrink-0">
                  <Key size={18} />
                </div>
                <div className="space-y-2.5">
                  <h3 className="text-sm font-bold text-gray-800 dark:text-white tracking-wide">🔑 2. Cara Mendapatkan & Memasang API Key</h3>
                  <p className="text-xs text-gray-600 dark:text-slate-400 leading-relaxed">
                    Ikuti langkah mudah berikut untuk mendapatkan API Key gratis Anda:
                  </p>
                  <ol className="list-decimal pl-4 text-xs text-gray-600 dark:text-slate-400 space-y-1.5">
                    <li>Kunjungi laman <a href="https://ai.google.dev" target="_blank" rel="noopener noreferrer" className="text-cyan-600 dark:text-cyan-400 hover:underline font-medium">Google AI Studio (ai.google.dev)</a>.</li>
                    <li>Masuk/Login menggunakan akun Google Anda.</li>
                    <li>Klik tombol biru <strong className="text-cyan-600 dark:text-cyan-400">"Get API Key"</strong> lalu pilih <strong className="text-cyan-600 dark:text-cyan-400">"Create API Key in new project"</strong>.</li>
                    <li>Salin (Copy) API Key yang berhasil dibuat, lalu tempelkan (Paste) pada input area aman di Sidebar aplikasi ini.</li>
                  </ol>
                </div>
              </div>

              {/* Section 3: Tips Navigasi Chat Area */}
              <div className="flex gap-4 items-start p-4 rounded-2xl border border-gray-100 dark:border-white/5 bg-gray-50/50 dark:bg-white/[0.02] hover:border-gray-200 dark:hover:border-white/10 transition-all duration-300">
                <div className="p-2.5 rounded-xl bg-purple-500/10 text-purple-600 dark:text-purple-400 shrink-0">
                  <Keyboard size={18} />
                </div>
                <div className="space-y-1.5">
                  <h3 className="text-sm font-bold text-gray-800 dark:text-white tracking-wide">⌨️ 3. Tips Navigasi Chat Area</h3>
                  <p className="text-xs text-gray-600 dark:text-slate-400 leading-relaxed">
                    Ketik pertanyaan atau permasalahan Anda di chatbox:
                  </p>
                  <ul className="list-disc pl-4 text-xs text-gray-600 dark:text-slate-400 space-y-1.5">
                    <li>Tekan <kbd className="px-1.5 py-0.5 rounded border border-gray-200 dark:border-white/10 bg-gray-100 dark:bg-slate-900 text-[10px] font-mono shadow-inner text-cyan-600 dark:text-cyan-400">Enter</kbd> untuk langsung mengirim pesan secara instan.</li>
                    <li>Tekan <kbd className="px-1.5 py-0.5 rounded border border-gray-200 dark:border-white/10 bg-gray-100 dark:bg-slate-900 text-[10px] font-mono shadow-inner text-cyan-600 dark:text-cyan-400">Shift + Enter</kbd> untuk membuat baris baru (line break) ke bawah tanpa mengirim pesan.</li>
                  </ul>
                </div>
              </div>

            </div>

            {/* Modal Actions Footer */}
            <div className="flex justify-end gap-3 pt-4 border-t border-gray-100 dark:border-white/5 mt-6 shrink-0">
              <button
                onClick={() => setIsModalOpen(false)}
                className="px-6 py-2.5 bg-gray-900 hover:bg-gray-800 text-white dark:bg-white dark:text-gray-900 dark:hover:bg-gray-100 rounded-full text-xs font-semibold cursor-pointer active:scale-95 transition-all shadow-sm"
              >
                Tutup Panduan
              </button>
            </div>

          </div>
        </div>
      )}
    </div>
  );
}
