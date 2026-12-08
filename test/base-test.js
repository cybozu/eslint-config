import { describe, it } from "node:test";
import assert from "assert";
import { base } from "../lib/base.js";
import { runLintWithFixtures } from "./lib/runLintWithFixtures.js";

describe("base", () => {
  it("should get expected errors and warnings with base flat config", async () => {
    const result = await runLintWithFixtures("base", base());

    assert.deepStrictEqual(result, {
      "error.js": {
        errors: [
          "no-var",
          "no-unused-vars",
          "getter-return",
          "no-self-assign",
          "no-import-assign",
          "require-atomic-updates",
          "no-async-promise-executor",
          "default-param-last",
          "prefer-regex-literals",
        ],
        warnings: ["no-useless-return"],
      },
      "warning.js": {
        warnings: [
          "import-x/no-duplicates",
          "import-x/no-duplicates",
          "array-callback-return",
          "max-params",
          "max-nested-callbacks",
          "@stylistic/key-spacing",
        ],
      },
      "ok.js": {},
    });
  });
});
