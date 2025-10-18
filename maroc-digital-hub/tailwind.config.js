/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'brand-background': '#f0e9dd', // Arrière-plan beige clair
        'brand-text': '#5a5042',        // Texte brun foncé
        'brand-button': '#d8c9b6',      // Beige plus foncé pour les boutons
        'brand-button-text': '#5a5042', // Couleur du texte des boutons
        'brand-green': '#6a8a79',       // Vert pour les secteurs et les étiquettes
        'brand-icon-bg': '#fbf7f0',     // Beige très clair pour le fond des icônes
        'brand-red': '#FF0000',         // Rouge pour l'étiquette "Startup du mois"
      },
      fontFamily: {
        // Vous pouvez ajouter une police personnalisée ici, par exemple : 'sans': ['VotrePolice', 'sans-serif']
      }
    },
  },
  plugins: [],
}
