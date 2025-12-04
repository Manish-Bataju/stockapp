export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      screens: {
        // Phones
        "phone-sm": { max: "480px" },
        "phone-md": { max: "640px" },
        "phone-lg": { max: "768px" },

        // Tablets
        "tablet-portrait": { min: "768px", max: "1024px" },
        "tablet-landscape": { min: "1024px", max: "1280px" },

        // Laptops / Desktops
        "laptop-sm": { min: "1280px", max: "1536px" },
        "laptop-md": { min: "1536px", max: "1920px" },
        "laptop-lg": { min: "1920px" },

        // Foldables (experimental)
        "fold-outer": { max: "800px" },
        "fold-inner": { min: "1536px" },
      },
    },
  },
  plugins: [
    function ({ addVariant }) {
      addVariant("portrait", "@media (orientation: portrait)");
      addVariant("landscape", "@media (orientation: landscape)");
    },
  ],
};
