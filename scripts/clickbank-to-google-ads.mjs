#!/usr/bin/env node
// Converts a ClickBank transactions export (CSV) into a Google Ads offline click-conversion
// import file.
//
//   node scripts/clickbank-to-google-ads.mjs path/to/clickbank-export.csv
//
// Only sales with a Google click ID in the extclid column are kept; refunds, chargebacks,
// rebills and test transactions are skipped. The output goes to
// out-google-ads/offline-conversions-YYYY-MM-DD.csv, which is git-ignored because it holds
// click IDs.
//
// Settings (environment variables, all optional):
//   GADS_CONVERSION_NAME  conversion action name in Google Ads   (default "ClickBank Sale")
//   CLICKBANK_TIMEZONE    time zone of the times in the export     (default "America/Los_Angeles")
//   GADS_TIMEZONE         time zone written to the import file     (default "America/New_York")
//   GADS_OUTPUT_DIR       output folder                            (default "out-google-ads")
//
// No dependencies: Node 22 or later.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

// ---------------------------------------------------------------------------------------------
// CSV
// ---------------------------------------------------------------------------------------------

/** Parses CSV text (RFC 4180: quoted fields, doubled quotes, CRLF). Detects comma or tab. */
export function parseCsv(text) {
  const clean = text.replace(/^\uFEFF/, "");
  const firstLine = clean.split(/\r?\n/, 1)[0] ?? "";
  const delimiter = (firstLine.match(/\t/g) ?? []).length > (firstLine.match(/,/g) ?? []).length ? "\t" : ",";

  const rows = [];
  let row = [];
  let field = "";
  let inQuotes = false;

  for (let i = 0; i < clean.length; i += 1) {
    const char = clean[i];
    if (inQuotes) {
      if (char === '"' && clean[i + 1] === '"') {
        field += '"';
        i += 1;
      } else if (char === '"') {
        inQuotes = false;
      } else {
        field += char;
      }
    } else if (char === '"') {
      inQuotes = true;
    } else if (char === delimiter) {
      row.push(field);
      field = "";
    } else if (char === "\n" || char === "\r") {
      if (char === "\r" && clean[i + 1] === "\n") {
        i += 1;
      }
      row.push(field);
      rows.push(row);
      row = [];
      field = "";
    } else {
      field += char;
    }
  }
  if (field !== "" || row.length > 0) {
    row.push(field);
    rows.push(row);
  }

  return rows.filter((cells) => cells.some((cell) => cell.trim() !== ""));
}

function csvField(value) {
  const text = String(value);
  return /[",\r\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
}

// ---------------------------------------------------------------------------------------------
// Columns
// ---------------------------------------------------------------------------------------------

const normalize = (header) => header.toLowerCase().replace(/[^a-z0-9]/g, "");

/**
 * Header patterns for each column we need, tried in order. Matching is on the header with
 * case, spaces and punctuation removed, so "Transaction Date" and "transaction_date" both match.
 */
const COLUMN_PATTERNS = {
  clickId: [/^extclid$/, /extclid/, /externalclickid/, /extclickid/, /partnerclickid/],
  date: [/^transactiontime$/, /^transactiondate/, /^txndate/, /^txntime/, /^date(time)?$/, /date/, /time/],
  type: [/^transactiontype$/, /^txntype$/, /^type$/, /transactiontype/, /type/],
  commission: [
    /^affiliatecommission$/,
    /^affiliateearnings$/,
    /^yourcommission$/,
    /^commission(amount)?$/,
    /commission/,
    /earnings/,
    /^amount$/,
  ],
};

/** Finds the column index for each field from the header row. */
export function detectColumns(headers) {
  const normalized = headers.map(normalize);
  const columns = {};

  for (const [field, patterns] of Object.entries(COLUMN_PATTERNS)) {
    for (const pattern of patterns) {
      const index = normalized.findIndex(
        (header, i) => pattern.test(header) && !Object.values(columns).includes(i),
      );
      if (index !== -1) {
        columns[field] = index;
        break;
      }
    }
  }

  if (columns.clickId === undefined) {
    throw new Error(
      [
        "No extclid column found in the ClickBank export, so sales cannot be matched to ad clicks.",
        "Export the transactions again including the affiliate tracking parameters (extclid).",
        `Columns found: ${headers.map((header) => `"${header}"`).join(", ")}`,
      ].join("\n"),
    );
  }

  const missing = ["date", "type", "commission"].filter((field) => columns[field] === undefined);
  if (missing.length > 0) {
    throw new Error(
      `Could not find the ${missing.join(", ")} column(s).\nColumns found: ${headers
        .map((header) => `"${header}"`)
        .join(", ")}`,
    );
  }

  return columns;
}

// ---------------------------------------------------------------------------------------------
// Transaction types
// ---------------------------------------------------------------------------------------------

/** Classifies ClickBank transaction types (report names and INS codes). */
export function classifyType(raw) {
  const type = normalize(raw);
  if (type.startsWith("test")) return "test";
  if (["sale", "sl"].includes(type)) return "sale";
  if (["rfnd", "refund"].includes(type) || type.startsWith("refund")) return "refund";
  if (["cgbk", "chargeback"].includes(type) || type.startsWith("chargeback")) return "chargeback";
  if (["bill", "rebill", "recurring"].includes(type) || type.includes("rebill")) return "rebill";
  return "other";
}

// ---------------------------------------------------------------------------------------------
// Dates and time zones
// ---------------------------------------------------------------------------------------------

/**
 * Parses the date/time formats ClickBank exports use into wall-clock parts:
 * "2026-12-18 14:05:09", "2026-12-18T14:05:09", "12/18/2026 2:05:09 PM", "12/18/2026 14:05".
 * Returns { year, month, day, hour, minute, second, offsetMinutes? }.
 */
export function parseDateTime(raw) {
  const value = raw.trim();

  let match = value.match(
    /^(\d{4})-(\d{2})-(\d{2})[T ](\d{1,2}):(\d{2})(?::(\d{2}))?(?:\.\d+)?\s*(Z|[+-]\d{2}:?\d{2})?$/i,
  );
  if (match) {
    const [, year, month, day, hour, minute, second = "0", zone] = match;
    const parts = { year: +year, month: +month, day: +day, hour: +hour, minute: +minute, second: +second };
    if (zone) {
      if (zone.toUpperCase() === "Z") {
        parts.offsetMinutes = 0;
      } else {
        const sign = zone.startsWith("-") ? -1 : 1;
        const digits = zone.replace(/[+:-]/g, "");
        parts.offsetMinutes = sign * (Number(digits.slice(0, 2)) * 60 + Number(digits.slice(2)));
      }
    }
    return parts;
  }

  match = value.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})(?:\s+(\d{1,2}):(\d{2})(?::(\d{2}))?\s*(AM|PM)?)?$/i);
  if (match) {
    const [, month, day, year, hourRaw = "0", minute = "0", second = "0", meridiem] = match;
    let hour = Number(hourRaw);
    if (meridiem) {
      hour = (hour % 12) + (meridiem.toUpperCase() === "PM" ? 12 : 0);
    }
    return { year: +year, month: +month, day: +day, hour, minute: +minute, second: +second };
  }

  throw new Error(`Unrecognized date/time: "${raw}"`);
}

/** Offset of a time zone from UTC, in minutes, at the given UTC instant. */
function zoneOffsetMinutes(timeZone, utcMillis) {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-US", {
      timeZone,
      hourCycle: "h23",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    })
      .formatToParts(new Date(utcMillis))
      .map((part) => [part.type, part.value]),
  );
  const asUtc = Date.UTC(+parts.year, +parts.month - 1, +parts.day, +parts.hour, +parts.minute, +parts.second);
  return (asUtc - utcMillis) / 60000;
}

/** Converts wall-clock parts in a time zone (or with an explicit offset) to a UTC instant. */
export function toUtcMillis(parts, sourceTimeZone) {
  const naive = Date.UTC(parts.year, parts.month - 1, parts.day, parts.hour, parts.minute, parts.second);
  if (parts.offsetMinutes !== undefined) {
    return naive - parts.offsetMinutes * 60000;
  }
  // Two passes handle the hours around daylight-saving changes.
  let guess = naive - zoneOffsetMinutes(sourceTimeZone, naive) * 60000;
  guess = naive - zoneOffsetMinutes(sourceTimeZone, guess) * 60000;
  return guess;
}

/** Formats a UTC instant as "yyyy-MM-dd HH:mm:ss" in the given time zone. */
export function formatInZone(utcMillis, timeZone) {
  const shifted = new Date(utcMillis + zoneOffsetMinutes(timeZone, utcMillis) * 60000);
  const pad = (n) => String(n).padStart(2, "0");
  return (
    `${shifted.getUTCFullYear()}-${pad(shifted.getUTCMonth() + 1)}-${pad(shifted.getUTCDate())} ` +
    `${pad(shifted.getUTCHours())}:${pad(shifted.getUTCMinutes())}:${pad(shifted.getUTCSeconds())}`
  );
}

// ---------------------------------------------------------------------------------------------
// Money
// ---------------------------------------------------------------------------------------------

/** "$12.34", "12.34", "1,234.50", "(12.34)", "-12.34 USD" -> absolute number. */
export function parseAmount(raw) {
  const digits = raw.replace(/[^0-9.]/g, "");
  const amount = Number(digits);
  if (!digits || !Number.isFinite(amount)) {
    throw new Error(`Unrecognized amount: "${raw}"`);
  }
  return Math.abs(amount);
}

// ---------------------------------------------------------------------------------------------
// Conversion
// ---------------------------------------------------------------------------------------------

/**
 * Turns parsed CSV rows into Google Ads conversions plus a summary.
 * Pure function: no file access, so it can be tested directly.
 */
export function convert(rows, options = {}) {
  const {
    conversionName = "ClickBank Sale",
    sourceTimeZone = "America/Los_Angeles",
    targetTimeZone = "America/New_York",
  } = options;

  if (rows.length === 0) {
    throw new Error("The CSV file is empty.");
  }

  const [headers, ...records] = rows;
  const columns = detectColumns(headers);
  const summary = {
    rowsRead: records.length,
    salesWithClickId: 0,
    salesWithoutClickId: 0,
    refundsAndChargebacksSkipped: 0,
    otherSkipped: 0,
    duplicatesRemoved: 0,
  };

  const seen = new Set();
  const conversions = [];

  for (const record of records) {
    const kind = classifyType(record[columns.type] ?? "");
    if (kind === "refund" || kind === "chargeback") {
      summary.refundsAndChargebacksSkipped += 1;
      continue;
    }
    if (kind !== "sale") {
      // Rebills (payment-plan installments) belong to the same click as the first sale, and
      // test transactions are not real sales.
      summary.otherSkipped += 1;
      continue;
    }

    const clickId = (record[columns.clickId] ?? "").trim();
    if (!clickId) {
      summary.salesWithoutClickId += 1;
      continue;
    }

    const utc = toUtcMillis(parseDateTime(record[columns.date] ?? ""), sourceTimeZone);
    const conversionTime = formatInZone(utc, targetTimeZone);
    const key = `${clickId}|${conversionTime}`;
    if (seen.has(key)) {
      summary.duplicatesRemoved += 1;
      continue;
    }
    seen.add(key);

    summary.salesWithClickId += 1;
    conversions.push({
      clickId,
      conversionName,
      conversionTime,
      value: parseAmount(record[columns.commission] ?? "").toFixed(2),
      currency: "USD",
    });
  }

  return { conversions, summary, columns };
}

/** Google Ads offline click-conversion import file (CSV). */
export function toGoogleAdsCsv(conversions, targetTimeZone = "America/New_York") {
  const lines = [
    `Parameters:TimeZone=${targetTimeZone}`,
    "Google Click ID,Conversion Name,Conversion Time,Conversion Value,Conversion Currency",
    ...conversions.map((conversion) =>
      [
        conversion.clickId,
        conversion.conversionName,
        conversion.conversionTime,
        conversion.value,
        conversion.currency,
      ]
        .map(csvField)
        .join(","),
    ),
  ];
  return `${lines.join("\n")}\n`;
}

function localDateStamp(date = new Date()) {
  const pad = (n) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

// ---------------------------------------------------------------------------------------------
// Command line
// ---------------------------------------------------------------------------------------------

function main() {
  const input = process.argv[2];
  if (!input) {
    console.error("Usage: node scripts/clickbank-to-google-ads.mjs <clickbank-export.csv>");
    process.exit(1);
  }

  const targetTimeZone = process.env.GADS_TIMEZONE || "America/New_York";
  const { conversions, summary } = convert(parseCsv(readFileSync(resolve(input), "utf8")), {
    conversionName: process.env.GADS_CONVERSION_NAME || "ClickBank Sale",
    sourceTimeZone: process.env.CLICKBANK_TIMEZONE || "America/Los_Angeles",
    targetTimeZone,
  });

  const outputDir = resolve(process.env.GADS_OUTPUT_DIR || "out-google-ads");
  mkdirSync(outputDir, { recursive: true });
  const outputFile = join(outputDir, `offline-conversions-${localDateStamp()}.csv`);
  writeFileSync(outputFile, toGoogleAdsCsv(conversions, targetTimeZone));

  console.log(`Wrote ${outputFile}`);
  console.log("");
  console.log(`Rows read:                       ${summary.rowsRead}`);
  console.log(`Sales with a click ID (exported): ${summary.salesWithClickId}`);
  console.log(`Sales without a click ID:         ${summary.salesWithoutClickId}`);
  console.log(`Refunds and chargebacks skipped:  ${summary.refundsAndChargebacksSkipped}`);
  console.log(`Other rows skipped (rebill/test): ${summary.otherSkipped}`);
  console.log(`Duplicates removed:               ${summary.duplicatesRemoved}`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  try {
    main();
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
}
