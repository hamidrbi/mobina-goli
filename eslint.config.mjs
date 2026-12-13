import config from "eslint-config-next/core-web-vitals";
import { globalIgnores } from "eslint/config";
const rules = [
  globalIgnores(["out/**", "pages-out/**", "qa/**", "next-env.d.ts"]),
  ...config,
  { rules: { "@next/next/no-img-element": "off" } },
];
export default rules;
