import React, { useEffect } from 'react';
import { useAppStore } from './store/useAppStore';
import { Dashboard } from './components/Dashboard';
import { Sidebar } from './components/Sidebar';
import { TopBar } from './components/TopBar';
import { ChatArea } from './components/ChatArea';
import { SettingsModal } from './components/SettingsModal';

function App() {
  const currentView = useAppStore((state) => state.currentView);
  const isDarkMode = useAppStore((state) => state.isDarkMode);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  if (currentView === 'dashboard') {
    return <Dashboard />;
  }

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-background text-textMain transition-colors duration-300">
      <Sidebar />
      <div className="flex flex-col flex-1 min-w-0">
        <TopBar />
        <ChatArea />
        <SettingsModal />
      </div>
    </div>
  );
}

export default App;
