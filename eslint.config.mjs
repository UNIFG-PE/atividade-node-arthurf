import globals from "globals";
import stylistic from "@stylistic/eslint-plugin";
import tseslint from "typescript-eslint";
import { defineConfig } from "eslint/config";

export default defineConfig([
    tseslint.configs.recommended,
    {
        files: ["**/*.{js,mjs,cjs,ts,mts,cts}"],
        plugins: { "@stylistic": stylistic },
        languageOptions: { globals: { ...globals.browser, ...globals.node } },
        rules: {
            "@stylistic/semi": "warn"
        }
    },
]);
