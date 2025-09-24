import js from "@eslint/js";
import react from "eslint-plugin-react";

export default [
  {
    files: ["src/**/*.{js,jsx}"],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      parserOptions: {
        ecmaFeatures: {
          jsx: true, // 👈 habilita JSX (y por tanto <> </>
        },
      },
      globals: {
        window: "readonly",
        document: "readonly",
      },
    },
    plugins: {
      react,
    },
    rules: {
      ...js.configs.recommended.rules,
      ...react.configs.recommended.rules,
      "react/react-in-jsx-scope": "off", // ya no hace falta importar React
    },
    settings: {
      react: {
        version: "detect",
      },
    },
  },
];
