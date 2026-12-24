import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

process.env.TZ = "America/New_York";

const source = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const block = source.match(/const fmtD[\s\S]*?(?=const grad)/)?.[0];

assert.ok(block, "the page contains the date-formatting block");

function todayFor(sourceBlock, instant) {
  class FixedDate extends Date {
    constructor(...args) {
      super(...(args.length ? args : [instant]));
    }
  }
  return new Function("Date", `${sourceBlock}; return today;`)(FixedDate);
}

const atUsEvening = "2026-12-24T01:30:00.000Z";

// At 8:30 PM EST on Dec 23, a Dec 24 release remains upcoming. The UTC
// expression it replaces returns Dec 24 here and therefore fails this check.
const utcBaseline = block.replace("const today = localDateKey();", "const today = new Date().toISOString().slice(0,10);");
assert.equal(todayFor(utcBaseline, atUsEvening), "2026-12-24");
assert.equal(todayFor(block, atUsEvening), "2026-12-23");
