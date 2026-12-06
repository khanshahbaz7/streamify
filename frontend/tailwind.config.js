/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        // Channel-based so Tailwind opacity modifiers (bg-surface/60, etc.)
        // work. The hex tokens in index.css stay for hand-written CSS.
        background: "rgb(var(--background-rgb) / <alpha-value>)",
        surface: {
          DEFAULT: "rgb(var(--surface-rgb) / <alpha-value>)",
          secondary: "rgb(var(--surface-secondary-rgb) / <alpha-value>)",
        },
        content: {
          DEFAULT: "rgb(var(--text-primary-rgb) / <alpha-value>)",
          secondary: "rgb(var(--text-secondary-rgb) / <alpha-value>)",
        },
        accent: {
          DEFAULT: "rgb(var(--accent-rgb) / <alpha-value>)",
          hover: "rgb(var(--accent-hover-rgb) / <alpha-value>)",
          strong: "rgb(var(--accent-strong-rgb) / <alpha-value>)",
          soft: "rgb(var(--accent-soft-rgb) / <alpha-value>)",
          contrast: "rgb(var(--accent-contrast-rgb) / <alpha-value>)",
        },
        border: "rgb(var(--border-rgb) / <alpha-value>)",
        success: {
          DEFAULT: "rgb(var(--success-rgb) / <alpha-value>)",
          strong: "rgb(var(--success-strong-rgb) / <alpha-value>)",
        },
        warning: "rgb(var(--warning-rgb) / <alpha-value>)",
        danger: {
          DEFAULT: "rgb(var(--danger-rgb) / <alpha-value>)",
          hover: "rgb(var(--danger-hover-rgb) / <alpha-value>)",
          strong: "rgb(var(--danger-strong-rgb) / <alpha-value>)",
        },
        info: "rgb(var(--info-rgb) / <alpha-value>)",
      },
      borderColor: {
        DEFAULT: "rgb(var(--border-rgb) / <alpha-value>)",
      },
      fontFamily: {
        sans: [
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "Helvetica Neue",
          "Arial",
          "sans-serif",
        ],
      },
      fontSize: {
        display: ["36px", { lineHeight: "44px", letterSpacing: "-0.02em" }],
        h1: ["28px", { lineHeight: "36px", letterSpacing: "-0.015em" }],
        h2: ["22px", { lineHeight: "30px", letterSpacing: "-0.01em" }],
        h3: ["18px", { lineHeight: "26px" }],
        "body-lg": ["16px", { lineHeight: "24px" }],
        body: ["14px", { lineHeight: "21px" }],
        caption: ["12px", { lineHeight: "18px" }],
        micro: ["11px", { lineHeight: "16px" }],
      },
      borderRadius: {
        sm: "6px",
        DEFAULT: "8px",
        md: "8px",
        lg: "12px",
        xl: "16px",
        "2xl": "20px",
        full: "9999px",
      },
      boxShadow: {
        popover:
          "0 8px 24px -8px rgb(0 0 0 / 0.16), 0 2px 6px -2px rgb(0 0 0 / 0.08)",
        dialog: "0 24px 64px -16px rgb(0 0 0 / 0.28)",
      },
      transitionDuration: {
        fast: "120ms",
        normal: "180ms",
        slow: "240ms",
      },
      maxWidth: {
        page: "1200px",
      },
      keyframes: {
        "fade-in": {
          from: { opacity: "0", transform: "translateY(4px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "scale-in": {
          from: { opacity: "0", transform: "scale(0.98)" },
          to: { opacity: "1", transform: "scale(1)" },
        },
      },
      animation: {
        "fade-in": "fade-in 180ms ease-out",
        "scale-in": "scale-in 180ms ease-out",
      },
    },
  },
  plugins: [],
};
