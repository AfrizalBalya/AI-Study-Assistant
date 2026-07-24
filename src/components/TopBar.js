import { useAppStore, MODES, SUBJECTS } from '../store/useAppStore';
import { Settings, Moon, Sun } from 'lucide-react';
import { useState, useEffect } from 'react';

export function TopBar() {
  const { currentSubject, currentMode, setSubject, setMode, toggleSettings } = useAppStore();
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  return (
    <header className="h-navbar border-b border-border bg-background flex items-center justify-between px-6 shrink-0">
      <div className="flex items-center gap-4">
        <select 
          value={currentSubject}
          onChange={(e) => setSubject(e.target.value)}
          className="bg-surface border border-border text-textMain text-sm rounded-md px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-primary/20 appearance-none min-w-[140px] cursor-pointer"
        >
          {Object.values(SUBJECTS).map((subject) => (
            <option key={subject} value={subject}>{subject}</option>
          ))}
        </select>

        <select 
          value={currentMode}
          onChange={(e) => setMode(e.target.value)}
          className="bg-surface border border-border text-textMain text-sm rounded-md px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-primary/20 appearance-none min-w-[140px] cursor-pointer"
        >
          {Object.values(MODES).map((mode) => (
            <option key={mode} value={mode}>{mode}</option>
          ))}
        </select>
      </div>

      <div className="flex items-center gap-3">
        <button 
          onClick={() => setIsDark(!isDark)}
          className="p-2 rounded-full hover:bg-surface text-textMuted transition-colors"
        >
          {isDark ? <Sun size={18} /> : <Moon size={18} />}
        </button>
        <button 
          onClick={toggleSettings}
          className="p-2 rounded-full hover:bg-surface text-textMuted transition-colors"
        >
          <Settings size={18} />
        </button>
      </div>
    </header>
  );
}
