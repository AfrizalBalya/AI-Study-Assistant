import { useAppStore } from '../store/useAppStore';
import { useShallow } from 'zustand/react/shallow';
import { cn } from '../utils/cn';
import { useEffect, useState } from 'react';
import { MessageSquare, ChevronLeft, ChevronRight, Trash2, Plus, Pencil, Check, X } from 'lucide-react';

export function Sidebar() {
  const { sessionHistory, isSidebarOpen, toggleSidebar, loadSession, deleteSession, startNewChat, renameSession, activeSessionId, setView } = useAppStore(
    useShallow((s) => ({
      sessionHistory: s.sessionHistory,
      isSidebarOpen: s.isSidebarOpen,
      toggleSidebar: s.toggleSidebar,
      loadSession: s.loadSession,
      deleteSession: s.deleteSession,
      startNewChat: s.startNewChat,
      renameSession: s.renameSession,
      activeSessionId: s.activeSessionId,
      setView: s.setView,
    }))
  );

  const [editingIdx, setEditingIdx] = useState(null);
  const [editTitle, setEditTitle] = useState('');

  // Ctrl+Shift+N keyboard shortcut for New Chat
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.ctrlKey && e.shiftKey && e.key === 'N') {
        e.preventDefault();
        startNewChat();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [startNewChat]);

  const startRename = (idx, currentTitle) => {
    setEditingIdx(idx);
    setEditTitle(currentTitle || '');
  };

  const confirmRename = (idx) => {
    renameSession(idx, editTitle.trim());
    setEditingIdx(null);
    setEditTitle('');
  };

  const cancelRename = () => {
    setEditingIdx(null);
    setEditTitle('');
  };

  const getSessionDisplayTitle = (session) => {
    if (session.title) return session.title;
    const firstMsg = session.messages[0]?.content || 'Empty session';
    return firstMsg.length > 30 ? firstMsg.slice(0, 30) + '...' : firstMsg;
  };

  return (
    <aside 
      className={cn(
        "bg-surface border-r border-border transition-all duration-300 flex flex-col h-screen flex-shrink-0 overflow-hidden",
        isSidebarOpen ? "w-sidebarOpen" : "w-sidebarClosed"
      )}
    >
      {/* 1. Header (Fixed at top) */}
      <div className={cn(
        "p-4 flex items-center border-b border-border h-navbar shrink-0 transition-all duration-300 gap-1.5",
        isSidebarOpen ? "justify-start" : "justify-center"
      )}>
        <button 
          onClick={toggleSidebar} 
          className="p-1.5 rounded-md hover:bg-border text-textMuted transition-colors shrink-0"
          aria-label={isSidebarOpen ? "Collapse sidebar" : "Expand sidebar"}
        >
          {isSidebarOpen ? <ChevronLeft size={20} /> : <ChevronRight size={20} />}
        </button>
        
        {isSidebarOpen && (
          <div 
            onClick={() => setView('dashboard')}
            className="cursor-pointer hover:opacity-80 select-none ml-2"
            title="Back to Dashboard"
          >
            <span className="font-semibold text-textMain tracking-tight truncate select-none">
              Study Session
            </span>
          </div>
        )}
      </div>

      {/* 2. Unified Compact New Chat Button (Fixed at top) */}
      <div className="p-3 pb-2 shrink-0 flex justify-center border-b border-border/30">
        <button
          onClick={startNewChat}
          title="New Chat (Ctrl+Shift+N)"
          className={cn(
            "flex items-center justify-center gap-2 rounded-lg border border-border bg-background hover:bg-chat-user text-textMain transition-all duration-300 ease-in-out shrink-0 overflow-hidden h-9",
            isSidebarOpen ? "w-full px-3 text-xs font-medium" : "w-9 p-1.5"
          )}
        >
          <Plus size={14} className="shrink-0" />
          <span className={cn(
            "transition-all duration-200 ease-in-out truncate font-medium",
            isSidebarOpen ? "opacity-100 max-w-full inline-block" : "opacity-0 max-w-0 pointer-events-none hidden"
          )}>
            New Chat
          </span>
        </button>
      </div>

      {/* 3. History List (Only this scrolls) */}
      <div className={cn(
        "flex-1 overflow-y-auto p-3 space-y-1.5 min-w-0 transition-all duration-300 sidebar-scroll",
        isSidebarOpen ? "opacity-100" : "opacity-0 pointer-events-none select-none"
      )}>
        {sessionHistory.length === 0 ? (
          <p className="text-sm text-textMuted text-center mt-10 truncate">No previous sessions</p>
        ) : (
          sessionHistory.map((session, idx) => {
            const isActive = session.id === activeSessionId;
            return (
              <div 
                key={idx}
                className={cn(
                  "relative group w-full text-left p-3 rounded-lg border transition-all flex flex-col gap-1.5 cursor-pointer min-w-0 overflow-hidden",
                  isActive 
                    ? "bg-chat-user border-primary/30 shadow-sm pl-4" 
                    : "bg-transparent border-transparent hover:bg-background hover:border-border"
                )}
                onClick={() => editingIdx !== idx && loadSession(session)}
              >
                {isActive && (
                  <div className="absolute left-0 top-3 bottom-3 w-1 bg-primary rounded-r-md" />
                )}
                {/* Mode + Subject badges — always visible */}
                <div className="flex justify-between items-center gap-2 min-w-0 w-full">
                  <span className="text-[11px] text-textMuted truncate">{session.subject}</span>
                  <span className="text-[10px] uppercase tracking-wider text-textMuted shrink-0">{session.mode.split(' ')[0]}</span>
                </div>

              {/* Title Row */}
              {editingIdx === idx ? (
                <div className="flex items-center gap-1 w-full min-w-0">
                  <input
                    type="text"
                    value={editTitle}
                    onChange={(e) => setEditTitle(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') confirmRename(idx);
                      if (e.key === 'Escape') cancelRename();
                    }}
                    onBlur={() => cancelRename()}
                    onClick={(e) => e.stopPropagation()}
                    autoFocus
                    placeholder={getSessionDisplayTitle(session)}
                    className="flex-1 text-sm bg-surface border border-border rounded px-2 py-1 text-textMain focus:outline-none focus:ring-1 focus:ring-primary/30 min-w-0 w-full"
                  />
                  <button onMouseDown={(e) => { e.preventDefault(); e.stopPropagation(); confirmRename(idx); }} className="p-1 text-green-500 hover:bg-green-500/10 rounded shrink-0">
                    <Check size={13} />
                  </button>
                  <button onMouseDown={(e) => { e.preventDefault(); e.stopPropagation(); cancelRename(); }} className="p-1 text-textMuted hover:bg-border rounded shrink-0">
                    <X size={13} />
                  </button>
                </div>
              ) : (
                <span className="text-sm font-medium text-textMain truncate w-full">
                  {getSessionDisplayTitle(session)}
                </span>
              )}

              {/* Action row: Rename + Delete — sits below the title */}
              {editingIdx !== idx && (
                <div className="flex items-center gap-1 mt-0.5 opacity-0 group-hover:opacity-100 transition-all shrink-0">
                  <button
                    onClick={(e) => { e.stopPropagation(); startRename(idx, session.title || ''); }}
                    className="p-1 rounded text-textMuted hover:text-primary hover:bg-surface transition-colors"
                    aria-label="Rename session"
                  >
                    <Pencil size={12} />
                  </button>
                  <button
                    onClick={(e) => { e.stopPropagation(); deleteSession(idx); }}
                    className="p-1 rounded text-textMuted hover:text-red-500 hover:bg-red-500/10 transition-colors"
                    aria-label="Delete session"
                  >
                    <Trash2 size={12} />
                  </button>
                </div>
              )}
            </div>
          );
        })
      )}
    </div>

      {/* 4. Collapsed State Icon view (Fixed at bottom) */}
      <div className={cn(
        "flex-col items-center gap-4 mt-4 mb-4 transition-all duration-300 shrink-0",
        !isSidebarOpen ? "flex opacity-100" : "opacity-0 pointer-events-none hidden"
      )}>
        <MessageSquare size={20} className="text-textMuted animate-pulse" />
      </div>
    </aside>
  );
}
