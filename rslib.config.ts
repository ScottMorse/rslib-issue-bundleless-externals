import { defineConfig } from "@rslib/core";

export default defineConfig({
  lib: [
    {
      bundle: false,
      source: {
        include: ["src/index.ts"],
      },
    },
  ],
  output: {
    externals: {
      "strip-json-comments": false,
      "shell-quote": false,
    },
    distPath: {
      root: "dist/",
    },
    cleanDistPath: true,
  },
});
