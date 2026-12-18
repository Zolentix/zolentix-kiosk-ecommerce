import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        kiosk: {
          bg: '#FFFDF9',
          surface: '#FFFFFF',
          'surface-hover': '#FFF8F0',
          'surface-raised': '#F5E6D3',
          border: 'rgba(0,0,0,0.06)',
          primary: '#FF6B35',
          'primary-light': '#E85D2C',
          accent: '#2D6A4F',
          text: '#1A1A1A',
          'text-muted': '#888888',
          'text-dim': '#BBBBBB',
          success: '#2D6A4F',
          warning: '#F59E0B',
          error: '#EF4444',
        },
      },
      fontFamily: {
        display: ['var(--font-dm-serif)', 'Georgia', 'serif'],
        body: ['var(--font-dm-sans)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-jetbrains)', 'monospace'],
      },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(135deg, #FF6B35, #FF8B5C)',
        'gradient-accent': 'linear-gradient(135deg, #FF6B35, #2D6A4F)',
      },
    },
  },
  plugins: [],
}

export default config
