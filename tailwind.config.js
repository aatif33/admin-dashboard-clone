export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        slate: require("tailwindcss/colors").slate,
      },
    },
  },
};
