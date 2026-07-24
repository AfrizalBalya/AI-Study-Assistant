import { useState, useRef, useEffect } from 'react';
import { useAppStore } from '../store/useAppStore';
import { useShallow } from 'zustand/react/shallow';
import { ArrowUp } from 'lucide-react';
import { cn } from '../utils/cn';

export function ChatInput() {
  const [text, setText] = useState('');
  const { sendMessage, isGenerating } = useAppStore(
    useShallow((s) => ({ sendMessage: s.sendMessage, isGenerating: s.isGenerating }))
  );
  const textareaRef = useRef(null);

  // Auto-resize the textarea to fit content, capped at ~6 lines
  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = Math.min(el.scrollHeight, 160) + 'px';
  }, [text]);

  const handleSubmit = async (e) => {
    if (e) e.preventDefault();
    if (!text.trim() || isGenerating) return;

    const userMessage = text;
    setText('');
    
    await sendMessage(userMessage);
  };

  const handleKeyDown = (e) => {
    // Enter to send, Shift+Enter for new line
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
    // Shift+Enter falls through naturally and inserts \n
  };

  return (
    <div className="p-4 md:p-6 bg-background">
      <div className="max-w-3xl mx-auto relative">
        <form 
          onSubmit={handleSubmit}
          className="relative flex items-end bg-surface border border-border rounded-2xl shadow-sm focus-within:ring-2 focus-within:ring-primary/20 focus-within:border-primary/30 transition-all"
        >
          <textarea 
            ref={textareaRef}
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={isGenerating}
            rows={1}
            placeholder={isGenerating ? "AI sedang berpikir..." : "Ask a question......"}
            className="w-full bg-transparent text-textMain px-5 py-4 pr-14 focus:outline-none placeholder:text-textMuted disabled:opacity-50 resize-none whitespace-pre-wrap overflow-y-auto max-h-40 leading-relaxed"
          />
          <button 
            type="submit"
            disabled={!text.trim() || isGenerating}
            className={cn(
              "absolute right-2 bottom-3 p-2 rounded-xl transition-all flex items-center justify-center",
              (text.trim() && !isGenerating)
                ? "bg-primary text-background shadow-md hover:opacity-90" 
                : "bg-border/50 text-textMuted cursor-not-allowed"
            )}
          >
            <ArrowUp size={18} strokeWidth={3} />
          </button>
        </form>
        <p className="text-center text-[11px] text-textMuted mt-3 font-medium tracking-wide">
          AI-Powered Study Assistant • Strictly Minimalist
        </p>
      </div>
    </div>
  );
}
