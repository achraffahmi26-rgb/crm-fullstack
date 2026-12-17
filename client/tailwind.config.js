/** @type {import('tailwindcss').Config} */
// Identité CRM : émeraude profonde (primaire) + lime (accent), SaaS.
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        crm: {
          orange: '#047857',
          orangeDark: '#065f46',
          deep: '#062e24',
          lime: '#a3e635',
          ink: '#0c2b21',
          muted: '#517065',
          line: '#d9e7dc',
          surface: '#f1f6f0',
        },
        // Les anciennes classes orange/sky/indigo/violet sont remappées
        // sur la famille émeraude/lime pour garder une seule identité.
        orange: {50:'#ecfdf5',100:'#d9f99d',500:'#059669',600:'#047857',700:'#065f46'},
        sky: {50:'#f0fdf4',100:'#dcfce7',600:'#0f766e',700:'#115e59'},
        indigo: {50:'#f7fee7',100:'#ecfccb',600:'#65a30d',700:'#4d7c0f'},
        violet: {50:'#ecfdf5',100:'#d1fae5',600:'#059669',700:'#047857'},
        slate: {100:'#e7efe8',200:'#d9e7dc',400:'#8aa79a',500:'#517065',600:'#3d5a4e',700:'#2c463a'},
      },
      boxShadow: {
        soft: '0 12px 32px rgba(6, 46, 36, 0.10)',
        lime: '0 10px 24px rgba(163, 230, 53, 0.35)',
      },
    },
  },
  plugins: [],
};
