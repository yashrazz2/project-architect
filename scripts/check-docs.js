#!/usr/bin/env node
const { existsSync, readFileSync } = require("node:fs");
const { join } = require("node:path");

const DOCS_DIR = process.argv[2] || "./docs";
const REQUIRED_DOCS = [
  "PRD.md",
  "TRD.md",
  "AppFlow.md",
  "Screens.md",
  "BackendSchema.md",
  "DesignBrief.md",
  "BuildPlan.md",
];

let issues = 0;

for (const doc of REQUIRED_DOCS) {
  const fullPath = join(DOCS_DIR, doc);
  if (!existsSync(fullPath)) {
    issues++;
    console.log("[FAIL] Missing required blueprint: " + fullPath);
    continue;
  }

  const content = readFileSync(fullPath, "utf8").trim();
  if (content.length < 120) {
    issues++;
    console.log("[FAIL] Blueprint looks incomplete (<120 chars): " + fullPath);
  }

  const placeholders = content.match(/\[(TBD|TODO|Insert[^\]]*|XX)\]/gi);
  if (placeholders) {
    issues += placeholders.length;
    console.log(
      "[FAIL] " +
        fullPath +
        ": Unresolved placeholders (" +
        placeholders.length +
        "x)",
    );
  }
}

if (issues === 0) {
  console.log(
    "[PASS] All 7 blueprint docs exist with zero unresolved placeholders.",
  );
  process.exit(0);
} else {
  console.log("\nTotal blueprint issues flagged: " + issues);
  process.exit(1);
}
