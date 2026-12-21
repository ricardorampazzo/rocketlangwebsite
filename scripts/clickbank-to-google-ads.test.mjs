// Run with: npm test
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, readdirSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { test } from "node:test";
import {
  classifyType,
  convert,
  detectColumns,
  formatInZone,
  parseAmount,
  parseCsv,
  parseDateTime,
  toGoogleAdsCsv,
  toUtcMillis,
} from "./clickbank-to-google-ads.mjs";

const script = fileURLToPath(new URL("./clickbank-to-google-ads.mjs", import.meta.url));
const fixture = fileURLToPath(new URL("./fixtures/clickbank-sample.csv", import.meta.url));

test("parses quoted fields with commas", () => {
  const rows = parseCsv('a,b\n"x, y","say ""hi"""\r\n');
  assert.deepEqual(rows, [["a", "b"], ["x, y", 'say "hi"']]);
});

test("finds columns by header name, in any order", () => {
  const columns = detectColumns(["extclid", "Affiliate Commission", "Transaction Type", "Transaction Date"]);
  assert.deepEqual(columns, { clickId: 0, date: 3, type: 2, commission: 1 });
});

test("stops with the list of columns when extclid is missing", () => {
  assert.throws(
    () => detectColumns(["Transaction Date", "Transaction Type", "Affiliate Commission"]),
    /No extclid column[\s\S]*"Transaction Date", "Transaction Type", "Affiliate Commission"/,
  );
});

test("classifies transaction types", () => {
  assert.equal(classifyType("SALE"), "sale");
  assert.equal(classifyType("Sale"), "sale");
  assert.equal(classifyType("RFND"), "refund");
  assert.equal(classifyType("Chargeback"), "chargeback");
  assert.equal(classifyType("BILL"), "rebill");
  assert.equal(classifyType("TEST_SALE"), "test");
});

test("converts Pacific time to New York time, including AM/PM input", () => {
  const la = "America/Los_Angeles";
  const ny = "America/New_York";
  assert.equal(formatInZone(toUtcMillis(parseDateTime("2026-12-18 10:15:00"), la), ny), "2026-12-18 13:15:00");
  // 11:30:45 PM Pacific is 2:30:45 AM the next day in New York.
  assert.equal(formatInZone(toUtcMillis(parseDateTime("12/19/2026 11:30:45 PM"), la), ny), "2026-12-20 02:30:45");
  // Summer time on both sides.
  assert.equal(formatInZone(toUtcMillis(parseDateTime("2026-07-04 09:00:00"), la), ny), "2026-07-04 12:00:00");
  // An explicit offset in the export wins over the configured time zone.
  assert.equal(formatInZone(toUtcMillis(parseDateTime("2026-12-18T15:00:00Z"), la), ny), "2026-12-18 10:00:00");
});

test("reads amounts in several formats", () => {
  assert.equal(parseAmount("$59.98"), 59.98);
  assert.equal(parseAmount("1,234.50"), 1234.5);
  assert.equal(parseAmount("($59.98)"), 59.98);
});

test("keeps only sales with a click ID and removes duplicates", () => {
  const { conversions, summary } = convert(parseCsv(readFileSync(fixture, "utf8")));
  assert.deepEqual(summary, {
    rowsRead: 8,
    salesWithClickId: 2,
    salesWithoutClickId: 1,
    refundsAndChargebacksSkipped: 2,
    otherSkipped: 2,
    duplicatesRemoved: 1,
  });
  assert.equal(
    toGoogleAdsCsv(conversions),
    [
      "Parameters:TimeZone=America/New_York",
      "Google Click ID,Conversion Name,Conversion Time,Conversion Value,Conversion Currency",
      "TEST-GCLID-1,ClickBank Sale,2026-12-18 13:15:00,59.98,USD",
      "TEST-GCLID-2,ClickBank Sale,2026-12-20 02:30:45,119.96,USD",
      "",
    ].join("\n"),
  );
});

test("command line writes the dated file and honors GADS_CONVERSION_NAME", () => {
  const outputDir = mkdtempSync(join(tmpdir(), "gads-"));
  try {
    const result = spawnSync(process.execPath, [script, fixture], {
      env: { ...process.env, GADS_OUTPUT_DIR: outputDir, GADS_CONVERSION_NAME: "Test Sale" },
      encoding: "utf8",
    });
    assert.equal(result.status, 0, result.stderr);
    assert.match(result.stdout, /Sales with a click ID \(exported\): 2/);

    const files = readdirSync(outputDir);
    assert.equal(files.length, 1);
    assert.match(files[0], /^offline-conversions-\d{4}-\d{2}-\d{2}\.csv$/);
    const output = readFileSync(join(outputDir, files[0]), "utf8");
    assert.match(output, /^TEST-GCLID-1,Test Sale,2026-12-18 13:15:00,59\.98,USD$/m);
  } finally {
    rmSync(outputDir, { recursive: true, force: true });
  }
});
