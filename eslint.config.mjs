import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const config = [
  ...nextVitals,
  ...nextTs,
  {
    ignores: [".next/**", "out/**", "node_modules/**", ".wrangler/**", "next-env.d.ts", "public/search-index.json"],
  },
  {
    // Páginas e componentes não podem ler os dados mock diretamente: só a camada de repositório.
    files: ["src/app/**", "src/components/**"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [{ group: ["@/data/*", "**/data/*"], message: "Use as funções de @/lib/repository." }],
        },
      ],
    },
  },
];

export default config;
