import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

export const MODES = {
  EXPLAIN: 'Explain Mode',
  QUIZ: 'Quiz Mode',
  SUMMARY: 'Summary Mode',
};

export const SUBJECTS = {
  MATH: 'Mathematics',
  SCIENCE: 'Science',
  HISTORY: 'History',
  LITERATURE: 'Literature',
};

// Global Zustand Store with Persist Middleware
export const useAppStore = create(
  persist(
    (set, get) => ({
      // Core State
      currentSubject: SUBJECTS.SCIENCE,
      currentMode: MODES.EXPLAIN,
      messages: [],
      sessionHistory: [],
      isGenerating: false,
      isSidebarOpen: true,
      userApiKey: '', // Initialized empty, persist will hydrate from localStorage
      isSettingsOpen: false,
      activeSessionId: null,
      isDarkMode: true, // default dark mode
  toggleDarkMode: () => set(state => ({ isDarkMode: !state.isDarkMode })),

      // Actions
      setView: (view) => set({ currentView: view }),
      setUserApiKey: (key) => set({ userApiKey: key }),

      toggleSettings: () => set((state) => ({ isSettingsOpen: !state.isSettingsOpen })),

      setSubject: (subject) => set((state) => {
        const history = state.messages.length > 0 
          ? [{ id: Date.now().toString(), subject: state.currentSubject, mode: state.currentMode, date: new Date(), messages: state.messages, title: '' }, ...state.sessionHistory]
          : state.sessionHistory;
        
        return {
          currentSubject: subject,
          messages: [],
          sessionHistory: history,
          activeSessionId: null,
        };
      }),

      setMode: (mode) => set((state) => {
        const history = state.messages.length > 0 
          ? [{ id: Date.now().toString(), subject: state.currentSubject, mode: state.currentMode, date: new Date(), messages: state.messages, title: '' }, ...state.sessionHistory]
          : state.sessionHistory;
        
        return {
          currentMode: mode,
          messages: [],
          sessionHistory: history,
          activeSessionId: null,
        };
      }),

      addMessage: (message) => set((state) => {
        const updatedMessages = [...state.messages, message];
        // FIFO 20: Keep only the 20 most recent messages to protect device memory and token limits
        if (updatedMessages.length > 20) {
          updatedMessages.splice(0, updatedMessages.length - 20);
        }

        // Auto-save history in real-time if currently in an active loaded session
        let updatedHistory = state.sessionHistory;
        if (state.activeSessionId) {
          updatedHistory = state.sessionHistory.map((s) => 
            s.id === state.activeSessionId ? { ...s, messages: updatedMessages } : s
          );
        }

        return { 
          messages: updatedMessages,
          sessionHistory: updatedHistory 
        };
      }),
      
      clearChat: () => set({ messages: [], activeSessionId: null }),

      startNewChat: () => set((state) => {
        const history = state.messages.length > 0
          ? [{ id: Date.now().toString(), subject: state.currentSubject, mode: state.currentMode, date: new Date(), messages: state.messages, title: '' }, ...state.sessionHistory]
          : state.sessionHistory;
        return { messages: [], sessionHistory: history, activeSessionId: null };
      }),

      renameSession: (idx, newTitle) => set((state) => ({
        sessionHistory: state.sessionHistory.map((s, i) => i === idx ? { ...s, title: newTitle } : s)
      })),

      deleteSession: (idx) => set((state) => {
        const deletedSession = state.sessionHistory[idx];
        const nextActiveId = state.activeSessionId === deletedSession?.id ? null : state.activeSessionId;
        const nextMessages = state.activeSessionId === deletedSession?.id ? [] : state.messages;
        return {
          sessionHistory: state.sessionHistory.filter((_, i) => i !== idx),
          activeSessionId: nextActiveId,
          messages: nextMessages
        };
      }),

      toggleSidebar: () => set((state) => ({
        isSidebarOpen: !state.isSidebarOpen
      })),

      loadSession: (session) => set(() => ({
        messages: session.messages,
        currentSubject: session.subject,
        currentMode: session.mode,
        activeSessionId: session.id || null,
        currentView: 'chat',
      })),

      setGenerating: (status) => set(() => ({
        isGenerating: status
      })),

      sendMessage: async (userMessage) => {
        const { currentSubject, currentMode, userApiKey, addMessage, setGenerating, toggleSettings } = get();

        if (get().isGenerating) return;

        // Add user message to UI state
        addMessage({ role: 'user', content: userMessage });

        if (!userApiKey) {
          addMessage({ 
            role: 'ai', 
            content: `⚠️ System Warning: Silakan masukkan API Key Gemini gratis Anda di Sidebar terlebih dahulu untuk mulai bertanya.` 
          });
          toggleSettings();
          return;
        }

        setGenerating(true);

        const systemPrompt = `You are an elite, high-fidelity tutor specializing in ${currentSubject}. You are operating in ${currentMode}.

CRITICAL INSTRUCTIONS TO FOLLOW STRICTLY:
1. ZERO FLUFF: Do not use opening pleasantries (e.g., "Tentu, mari kita jelaskan", "Baiklah"). Jump instantly into the core explanation.
2. HIGH-IMPACT ANALOGIES: For any complex concept, you MUST provide at least one extreme, relatable real-world analogy before breaking down the technical details.
3. STRICT MICRO-FORMATTING: Keep paragraphs extremely short (MAXIMUM 3 sentences per paragraph). When generating step-by-step instructions, you MUST use clear Markdown formatting, bullet points, and triple line breaks (\\n\\n\\n) between big steps. Maintain a clean, minimalist UI aesthetic.
4. PROVOCATIVE HOOK: You MUST end every single response with exactly ONE provocative, conceptual question that forces critical thinking. Do not summarize at the end.`;

        // TRUE MULTI-TURN HISTORY PAYLOAD
        // Map local state to Gemini's expected `{ role, parts: [{text}] }` format
        const chatHistory = get().messages.map(msg => ({
          role: msg.role === 'user' ? 'user' : 'model',
          parts: [{ text: msg.content }]
        }));

        // Inject the System Prompt ONLY into the absolute first message of the array
        if (chatHistory.length > 0) {
          chatHistory[0].parts[0].text = `[SYSTEM INSTRUCTION]\n${systemPrompt}\n\n[USER QUESTION]\n${chatHistory[0].parts[0].text}`;
        }

        try {
          const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${userApiKey}`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json'
            },
            body: JSON.stringify({
              contents: chatHistory
            })
          });

          if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));
            console.error(`Gemini API Failed! Status: ${response.status} ${response.statusText}`, errorData);
            throw new Error(errorData.error?.message || `HTTP ${response.status} - ${response.statusText}`);
          }

          const data = await response.json();
          const aiResponseText = data.candidates?.[0]?.content?.parts?.[0]?.text;
          
          if (!aiResponseText) throw new Error("Invalid response format received from Gemini.");

          addMessage({ role: 'model', content: aiResponseText });
        } catch (error) {
          console.error("Store Error in sendMessage:", error);
          addMessage({ 
            role: 'model', 
            content: `❌ Error: ${error.message}` 
          });
        } finally {
          setGenerating(false);
        }
      }
    }),
    {
      name: 'ai-study-storage', // unique name for localStorage
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ 
        userApiKey: state.userApiKey,
        messages: state.messages,
        sessionHistory: state.sessionHistory
      }), // Persist API key, active messages, and session history
    }
  )
);
