import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
  {
    // The react-three-fiber scene (components/sketch) is driven imperatively by
    // design. Its render loop mutates the three.js scene graph in place — camera
    // transforms, material uniforms, object rotations — 60 times a second.
    //
    // That is not a workaround, it is the only way r3f works: routing per-frame
    // values through React state would re-render the tree every frame. The
    // objects being mutated are three.js instances that live outside React's
    // ownership, so React's immutability guarantees do not apply to them.
    //
    // Scoped to this directory so the rules keep protecting the rest of the app.
    files: ["components/sketch/**/*.tsx", "components/sketch/**/*.ts"],
    rules: {
      "react-hooks/immutability": "off",
      "react-hooks/refs": "off",
    },
  },
]);

export default eslintConfig;
