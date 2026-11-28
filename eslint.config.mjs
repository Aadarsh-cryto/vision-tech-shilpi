import { FlatCompat } from "@eslint/eslintrc";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

const compat = new FlatCompat({ baseDirectory: dirname(fileURLToPath(import.meta.url)) });

const eslintConfig = [...compat.extends("next/core-web-vitals", "next/typescript")];

const finalConfig = [{ ignores: [".next/**", "node_modules/**", "out/**", "build/**", "next-env.d.ts"] }, ...eslintConfig];

export default finalConfig;
