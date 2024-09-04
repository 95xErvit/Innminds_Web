import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    screens: 
    {
      'mn': '340px',
      'xs': '500px',
      'sm': '640px',
      'md': '768px',
      'lg': '1024px',
      'xl': '1280px',
      'xxl': '1920px',
   },
    fontFamily: {
        impact: ["var(--font-impact)"],
        avenirLight: ["var(--font-avenirLight)"],
        avenirBold: ["var(--font-avenirBold)"],
    }, 
    extend: {
      colors: {
        white: '#FFFFFF',
        whiteIM:"#F0EDE5",
        gray: '#EEEEEE',  
        blueIM: '#2D64DA',
        bluelightIM: '#4374de',
        blackIM: '#222126',
        black:'#1A1A1C',
        redIM: '#E34A21',
        orangeIM: '#FDB104',
      },
      animation: {
       marquee: 'marquee 25s linear infinite',
       marquee2: 'marquee2 25s linear infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-100%)' },
        },
        marquee2: {
          '0%': { transform: 'translateX(100%)' },
          '100%': { transform: 'translateX(0%)' },
        },
      }, 
    },
  },
  plugins: [],
};
export default config;
