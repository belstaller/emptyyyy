import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic':
          'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
      },
      colors: {
        'pastel-pink': {
          50:  '#fff0f5',
          100: '#ffe0ec',
          200: '#ffb3cc',
          300: '#ff85ab',
          400: '#ff6699',
          500: '#ff4d88',
          600: '#e6336e',
          700: '#cc1a55',
          800: '#99103d',
          900: '#660827',
        },
      },
    },
  },
  plugins: [],
}
export default config