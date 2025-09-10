import js from "@eslint/js";
import globals from "globals";
import react from "eslint-plugin-react";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";
import { defineConfig, globalIgnores } from "eslint/config";

export default defineConfig([
  globalIgnores(["dist"]),
  {
    // JS/JSX (TS/TSX de lintlenecekse deseni genişlet)
    files: ["**/*.{js,jsx}"],
    // jsx-eslint/react flat config + yeni JSX transformu
    ...react.configs.flat.recommended,
    ...react.configs.flat["jsx-runtime"],
    // Hooks & Refresh preset'leri
    ...reactHooks.configs["recommended-latest"],
    ...reactRefresh.configs.vite,
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      globals: globals.browser,
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
    settings: {
      react: { version: "detect" }, // versiyonu otomatik algıla
    },
    plugins: {
      react,
      "react-hooks": reactHooks,
      "react-refresh": reactRefresh,
    },
    rules: {
      // prop-types denetimini tamamen kapat
      "react/prop-types": "off",
      // kendi kuralın
      "no-unused-vars": ["error", { varsIgnorePattern: "^[A-Z_]" }],
    },
  },
]);
