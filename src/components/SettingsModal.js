import { useAppStore } from '../store/useAppStore';
import { X, Key } from 'lucide-react';

export function SettingsModal() {
  const { isSettingsOpen, toggleSettings, userApiKey, setUserApiKey } = useAppStore();

  if (!isSettingsOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="bg-background border border-border rounded-2xl shadow-xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        <div className="flex justify-between items-center p-4 border-b border-border">
          <div className="flex items-center gap-2 text-textMain font-medium">
            <Key size={18} className="text-textMuted" />
            <span>Settings</span>
          </div>
          <button 
            onClick={toggleSettings}
            className="p-1.5 rounded-lg hover:bg-surface text-textMuted transition-colors"
          >
            <X size={18} />
          </button>
        </div>
        
        <div className="p-6">
          <label className="block text-sm font-medium text-textMain mb-2">
            Enter Your API Key
          </label>
          <input 
            type="password"
            value={userApiKey}
            onChange={(e) => setUserApiKey(e.target.value)}
            placeholder="Enter the Gemini API key"
            className="w-full bg-surface border border-border text-textMain text-sm rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/30 transition-all"
          />
          <p className="text-xs text-textMuted mt-3 leading-relaxed">
            Your key is stored locally in your browser and never sent to our servers. It is required to power the AI Study Assistant.
          </p>
        </div>

        <div className="p-4 bg-surface border-t border-border flex justify-end">
          <button 
            onClick={toggleSettings}
            className="bg-primary text-background px-4 py-2 rounded-lg text-sm font-medium hover:opacity-90 transition-opacity"
          >
            Save & Close
          </button>
        </div>
      </div>
    </div>
  );
}
