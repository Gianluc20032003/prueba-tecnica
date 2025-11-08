/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/(app)/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/login/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/unauthorized/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {},
  },
  plugins: [],
  corePlugins: {
    preflight: false, // Desactivar el reset CSS de Tailwind para evitar conflictos con Payload
  },
}

