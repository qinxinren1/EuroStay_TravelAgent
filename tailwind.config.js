/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // 主色调
        primary: {
          50: '#f0f9f0',
          100: '#dcf2dc',
          200: '#bce4bc',
          300: '#8dd08d',
          400: '#5bb55b',
          500: '#2C5F2D', // 主色
          600: '#234a24',
          700: '#1d3a1e',
          800: '#172e18',
          900: '#142514',
        },
        secondary: {
          50: '#fdf8f3',
          100: '#f9ede0',
          200: '#f2d7c1',
          300: '#e9bb93',
          400: '#dd9663',
          500: '#8B4513', // 辅助色
          600: '#7a3d11',
          700: '#65320f',
          800: '#52290d',
          900: '#44220b',
        },
        accent: {
          50: '#fefcf0',
          100: '#fdf7d9',
          200: '#fbedb3',
          300: '#f8df7d',
          400: '#f4cc47',
          500: '#D4AF37', // 强调色
          600: '#c19a2e',
          700: '#a17a26',
          800: '#816124',
          900: '#6b5122',
        },
        background: '#F8F6F1', // 主背景色
        surface: '#FFFFFF', // 卡片背景色
        'surface-secondary': '#F5F5F5', // 次要背景色
        text: {
          primary: '#2C2C2C', // 主文字色
          secondary: '#666666', // 次要文字色
          tertiary: '#999999', // 辅助文字色
          inverse: '#FFFFFF', // 反白文字色
        },
        status: {
          success: '#28A745',
          warning: '#FFC107',
          error: '#DC3545',
          info: '#17A2B8',
        }
      },
      fontFamily: {
        'display': ['Playfair Display', 'serif'], // 标题字体
        'body': ['Inter', 'sans-serif'], // 正文字体
        'mono': ['JetBrains Mono', 'monospace'], // 等宽字体
      },
      fontSize: {
        'xs': ['12px', '16px'],
        'sm': ['14px', '20px'],
        'base': ['16px', '24px'],
        'lg': ['18px', '26px'],
        'xl': ['20px', '28px'],
        '2xl': ['24px', '32px'],
        '3xl': ['28px', '36px'],
        '4xl': ['36px', '44px'],
        '5xl': ['48px', '56px'],
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
        'xl': '32px',
        '2xl': '48px',
        '3xl': '64px',
      },
      borderRadius: {
        'xs': '2px',
        'sm': '4px',
        'md': '8px',
        'lg': '16px',
        'xl': '24px',
      },
      boxShadow: {
        'soft': '0 2px 8px rgba(0, 0, 0, 0.1)',
        'medium': '0 4px 16px rgba(0, 0, 0, 0.15)',
        'large': '0 8px 32px rgba(0, 0, 0, 0.2)',
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease-in-out',
        'slide-in': 'slideIn 0.3s ease-out',
        'scale-in': 'scaleIn 0.3s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideIn: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.9)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
} 