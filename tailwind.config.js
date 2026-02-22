export default {
  theme: {
    extend: {
      textShadow: {
        sm: "1px 1px 2px rgba(0,0,0,0.5)",
        DEFAULT: "2px 2px 4px rgba(0,0,0,0.6)",
        lg: "3px 3px 8px rgba(0,0,0,0.7)",
      },
    },
  },
  plugins: [
    function({ addUtilities, theme }) {
      const textShadows = theme("textShadow");
      const utilities = Object.entries(textShadows).map(([key, value]) => {
        return {
          [`.text-shadow${key === "DEFAULT" ? "" : `-${key}`}`]: {
            textShadow: value,
          },
        };
      });

      addUtilities(utilities);
    },
  ],
};
