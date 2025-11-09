/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        "primary": "#0052cc",
        "accent-green": "#00875a",
        "text-primary": "#172b4d",
        "text-secondary": "#6b778c",
        "border-default": "#dfe1e6",
        "background-subtle": "#fafbfc",
        "error": "#de350b",
        "error-background": "#ffebe6",
        "success": "#00875a",
        "background-light": "#f6f6f8",
        "background-dark": "#101622",
        "warning": "#ffc107",
        "danger": "#dc3545",
        "surface-light": "#ffffff",
        "surface-dark": "#1c2431",
        "border-light": "#e5e7eb",
        "border-dark": "#324467",
        "text-primary-light": "#1f2937",
        "text-primary-dark": "#f9fafb",
        "text-secondary-light": "#6b7280",
        "text-secondary-dark": "#92a4c9",
      },
      fontFamily: {
        "display": ["Inter", "sans-serif"]
      },
      borderRadius: {"DEFAULT": "0.375rem", "lg": "0.5rem", "xl": "0.75rem", "full": "9999px"},
      boxShadow: {
        'subtle': '0 1px 3px 0 rgb(0 0 0 / 0.05), 0 1px 2px -1px rgb(0 0 0 / 0.05)',
      }
    },
  },
  plugins: [],
}
