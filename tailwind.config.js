/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    // colors: {
    //   // "3dblue": "#2839FD",
    // },
    extend: {
      colors: {
        "3dblue": "#2839FD",
        "3dback": "#e8e8ed",
      },
      fontFamily: {
        montserrat: ["Montserrat", "sans-serif"],
        delagoth: ["Dela Gothic One", "sans-serif"],
        // Add more custom font families as needed
      },
    },
  },
  plugins: [],
};
