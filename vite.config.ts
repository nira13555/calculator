import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig, loadEnv} from 'vite';
import { resolve } from 'path';

export default defineConfig(({mode}) => {
  const env = loadEnv(mode, '.', '');
  return {
    plugins: [react(), tailwindcss()],
    define: {
      'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY),
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    build: {
      rollupOptions: {
        input: {
          main: resolve(__dirname, 'index.html'),
          mortgage: resolve(__dirname, 'mortgage.html'),
          loan: resolve(__dirname, 'loan.html'),
          retirement: resolve(__dirname, 'retirement.html'),
          bmi: resolve(__dirname, 'bmi.html'),
          calorie: resolve(__dirname, 'calorie.html'),
          tax: resolve(__dirname, 'tax.html'),
          rent_vs_buy: resolve(__dirname, 'rent-vs-buy.html'),
          credit_card: resolve(__dirname, 'credit-card.html'),
          auto_loan: resolve(__dirname, 'auto-loan.html'),
          investment: resolve(__dirname, 'investment.html'),
          paycheck: resolve(__dirname, 'paycheck.html'),
          student_loan: resolve(__dirname, 'student-loan.html'),
          inflation: resolve(__dirname, 'inflation.html'),
          tip: resolve(__dirname, 'tip.html'),
          savings: resolve(__dirname, 'savings.html'),
        },
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
    },
  };
});
