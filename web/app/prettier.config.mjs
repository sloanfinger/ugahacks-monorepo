/** @type {import("prettier").Config} */
const config = {
  plugins: ["prettier-plugin-tailwindcss"],
  tailwindStylesheet: "./src/styles/app.css",
  tailwindFunctions: ["cva", "cn"],
};

export default config;
