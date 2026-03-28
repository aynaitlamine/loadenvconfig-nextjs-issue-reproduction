import { loadEnvConfig } from "@next/env";
import path from "node:path";

const { loadedEnvFiles, combinedEnv } = loadEnvConfig(
  path.resolve(process.cwd(), "../../"), // monorepo root
);

// const { loadedEnvFiles, combinedEnv } =  loadEnvConfig(
//   path.resolve(process.cwd(), "../../"),
//   undefined,
//   undefined,
//   true,
// );

console.log(loadedEnvFiles); // []
console.log(combinedEnv.DATABASE_URL); // undefined
