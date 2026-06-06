module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        slate: {
          50: '#F8FAF5',   // Primary background color
          100: '#E8F5D9',  // Secondary background / Sidebar background
          200: '#E5E7EB',  // Border color
          300: '#DDF7C8',  // Secondary accent / Stats cards bg
          400: '#9CA3AF',
          500: '#6B7280',  // Secondary text color
          600: '#4B5563',
          700: '#374151',
          800: '#1F2937',
          900: '#111827',  // Primary text color
          950: '#F8FAF5',  // App background
        },
        indigo: {
          50: '#E8F5D9',   // Light active background
          100: '#DDF7C8',  // Secondary accent
          200: '#DDF7C8',
          500: '#9FE870',  // Primary accent / Progress indicators
          600: '#84CC16',  // Button color / Active nav color
          700: '#65A30D',  // Hover button color
          800: '#65A30D',
          900: '#4d7c0f',
        },
        blue: {
          50: '#E8F5D9',   // Light active background fallback
          100: '#DDF7C8',  // Secondary accent
          200: '#DDF7C8',
          500: '#9FE870',  // Primary accent
          600: '#84CC16',  // Button color
          700: '#65A30D',  // Hover button color
          800: '#65A30D',
        },
        emerald: {
          50: '#F8FAF5',
          100: '#E8F5D9',
          500: '#22C55E',  // Success status color
          600: '#16a34a',
        },
        amber: {
          50: '#FFFDEB',
          500: '#FACC15',  // Warning status color
          600: '#d97706',
        },
        rose: {
          50: '#FEF2F2',
          500: '#EF4444',  // Danger status color
          600: '#dc2626',
        },
        teal: {
          50: '#F8FAF5',
          500: '#9FE870',  // Primary accent fallback
          600: '#84CC16',
        },
        violet: {
          50: '#F8FAF5',
          500: '#84CC16',  // Button color fallback
          600: '#65A30D',
        },
        purple: {
          50: '#F8FAF5',
          500: '#84CC16',  // Button color fallback
          600: '#65A30D',
        }
      }
    },
  },
  plugins: [],
}
