import { useAppStore } from '../store/useAppStore';
import { useShallow } from 'zustand/react/shallow';
import { cn } from '../utils/cn';
import { useEffect, useRef, useState, useCallback } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import 'katex/dist/katex.min.css';
import { Copy, Check } from 'lucide-react';

function CopyButton({ text }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }, [text]);

  return (
    <button
      onClick={handleCopy}
      className="absolute top-2 right-2 p-1.5 rounded-lg bg-surface/80 backdrop-blur-sm border border-border text-textMuted hover:text-textMain hover:bg-surface transition-all opacity-0 group-hover:opacity-100"
      aria-label="Copy response"
    >
      {copied ? <Check size={14} className="text-green-500" /> : <Copy size={14} />}
    </button>
  );
}

/**
 * Sanitize raw AI response text before passing to ReactMarkdown.
 * Converts escaped literal \n sequences into real newlines and trims trailing whitespace.
 */
function sanitizeContent(raw) {
  return raw
    .replace(/\\n/g, '\n')  // Convert escaped literal \n to real newlines
    .replace(/\n{4,}/g, '\n\n\n')  // Cap excessive newlines at 3
    .trim();
}

export function MessageList() {
  const { messages, isGenerating } = useAppStore(
    useShallow((s) => ({ messages: s.messages, isGenerating: s.isGenerating }))
  );
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isGenerating]);

  if (messages.length === 0) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center text-textMuted min-h-0">
        <div className="w-16 h-16 bg-surface rounded-2xl flex items-center justify-center mb-6 border border-border shadow-sm">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 14l4-4"/>
            <path d="M3.34 19a10 10 0 1 1 17.32 0"/>
          </svg>
        </div>
        <h2 className="text-xl font-medium text-textMain mb-2">How can I help you study?</h2>
        <p className="text-sm">Start typing a concept or question below.</p>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto px-4 py-8 md:px-8 flex flex-col gap-6 min-h-0">
      <div className="max-w-3xl mx-auto w-full flex flex-col gap-6">
        {messages.map((msg, idx) => (
          <div 
            key={idx} 
            className={cn(
              "flex w-full",
              msg.role === 'user' ? "justify-end" : "justify-start"
            )}
          >
            {msg.role === 'user' ? (
              <div className="px-5 py-3.5 max-w-[85%] sm:max-w-[75%] rounded-2xl rounded-br-sm text-[15px] leading-relaxed bg-chat-user text-textMain whitespace-pre-wrap">
                {msg.content}
              </div>
            ) : (
              <div className="relative group max-w-[85%] sm:max-w-[75%] px-5 py-4 rounded-2xl rounded-bl-sm text-[15px] leading-relaxed bg-chat-ai text-textMain border border-border shadow-sm">
                <CopyButton text={msg.content} />
                <div className="prose-ai">
                  <ReactMarkdown remarkPlugins={[remarkGfm, remarkMath]} rehypePlugins={[rehypeKatex]}>
                    {sanitizeContent(msg.content)}
                  </ReactMarkdown>
                </div>
              </div>
            )}
          </div>
        ))}
        {isGenerating && (
          <div className="flex w-full justify-start">
            <div className="px-5 py-4 bg-chat-ai border border-border shadow-sm rounded-2xl rounded-bl-sm flex gap-1.5 items-center">
              <div className="w-2 h-2 rounded-full bg-textMuted animate-bounce" />
              <div className="w-2 h-2 rounded-full bg-textMuted animate-bounce" style={{ animationDelay: '0.2s'}} />
              <div className="w-2 h-2 rounded-full bg-textMuted animate-bounce" style={{ animationDelay: '0.4s'}} />
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>
    </div>
  );
}
