module.exports = {
  darkMode: 'class',
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: 'var(--background)',
        surface: 'var(--surface)',
        primary: 'var(--primary)',
        border: 'var(--border)',
        textMain: 'var(--text-main)',
        textMuted: 'var(--text-muted)',
        chat: {
          user: 'var(--chat-user)',
          ai: 'var(--chat-ai)'
        },
        cyberDark: '#0B0F19',
        neonCyan: '#06b6d4',
        neonIndigo: '#6366F1',
        neonPurple: '#a78bfa',
        heroGradient: 'linear-gradient(to right, #22d3ee, #6366f1, #a78bfa)'
      },
    backgroundImage: {
      'hero-gradient': 'linear-gradient(to right, #22d3ee, #6366f1, #a78bfa)',
      'gemini-radial': 'radial-gradient(circle at center, #0B0F19, #1a1f2b, #2b2f44)'
    },
    // Added hero gradient and gemini radial background images
      spacing: {
        navbar: 'var(--navbar-height)',
        sidebarOpen: 'var(--sidebar-width-open)',
        sidebarClosed: 'var(--sidebar-width-closed)',
      },
      height: {
        navbar: 'var(--navbar-height)',
      },
      width: {
        sidebarOpen: 'var(--sidebar-width-open)',
        sidebarClosed: 'var(--sidebar-width-closed)',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
