import fs from "node:fs";
import path from "node:path";
import xlsx from "node-xlsx";
import { chromium } from "playwright";

const TARGET_URL = "https://tataminiessay.com/?utm_source=youthinfluence&utm_medium=source17";
const MAX_PLEDGE_LENGTH = 500;
const LEDGER_FILE = "submitted_ledger.jsonl";
const RESULTS_XLSX = "results.xlsx";
const XLSX_SYNC_INTERVAL = 10;

const OCCUPATION_OPTIONS = [
  { value: "Doctor", label: "Doctor" },
  { value: "Lawyer", label: "Lawyer" },
  { value: "Astronaut", label: "Astronaut" },
  { value: "AirForcePilot", label: "Air Force Pilot" },
  { value: "Teacher", label: "Teacher" },
  { value: "Farmer", label: "Farmer" },
  { value: "IPSOfficer", label: "IPS Officer" },
  { value: "CricketerBatsman", label: "Cricketer - Batsman" },
  { value: "CricketerBowler", label: "Cricketer - Bowler" },
  { value: "VisualArtist", label: "Visual Artist" },
  { value: "SocialWorker", label: "Social Worker" },
  { value: "AiEngineer", label: "AI Engineer" },
  { value: "E-sportAthelete", label: "E-Sport Athlete" },
  { value: "Environmentalist", label: "Environmentalist" },
  { value: "EthicalHacker", label: "Ethical Hacker" },
  { value: "Paratrooper", label: "Paratrooper" },
  { value: "DigitalContentCreator", label: "Digital Content Creator" },
  { value: "WildlifeConservationist", label: "Wildlife Conservationist" },
  { value: "MarineBiologist", label: "Marine Biologist" },
  { value: "SocialEntrepreneur", label: "Social Entrepreneur" },
  { value: "CivilEngineer", label: "Civil Engineer" },
  { value: "RenewableEnergyScientist", label: "Renewable Energy Scientist" },
  { value: "IndustrialDesigner", label: "Industrial Designer" },
  { value: "PolicyAdvisor", label: "Policy Advisor" },
  { value: "Chef", label: "Chef" },
  { value: "Vet", label: "Veterinarian" },
  { value: "Inventor", label: "Inventor" },
];

const OCCUPATION_LOOKUP = new Map();
for (const opt of OCCUPATION_OPTIONS) {
  OCCUPATION_LOOKUP.set(opt.value.toLowerCase(), opt.value);
  OCCUPATION_LOOKUP.set(opt.label.toLowerCase(), opt.value);
  OCCUPATION_LOOKUP.set(opt.label.toLowerCase().replace(/[^a-z0-9]/g, ""), opt.value);
  OCCUPATION_LOOKUP.set(opt.value.toLowerCase().replace(/[^a-z0-9]/g, ""), opt.value);
}

function resolveOccupationValue(raw) {
  const s = String(raw ?? "").trim();
  if (!s) return null;
  return (
    OCCUPATION_LOOKUP.get(s.toLowerCase()) ||
    OCCUPATION_LOOKUP.get(s.toLowerCase().replace(/[^a-z0-9]/g, "")) ||
    null
  );
}

function normalizeGender(raw) {
  const g = String(raw ?? "").trim().toLowerCase();
  if (g === "male" || g === "m") return "male";
  if (g === "female" || g === "f") return "female";
  return null;
}

function parseArgs(argv) {
  const opts = {
    input: "entries.xlsx",
    dryRun: false,
    testMode: false,
    limit: Infinity,
    headed: true,
    retryFailed: false,
    overnight: false,
  };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--dry-run") opts.dryRun = true;
    else if (a === "--test-mode") opts.testMode = true;
    else if (a === "--headed") opts.headed = true;
    else if (a === "--headless") opts.headed = false;
    else if (a === "--retry-failed") opts.retryFailed = true;
    else if (a === "--overnight") opts.overnight = true;
    else if (a === "--limit" && argv[i + 1]) {
      opts.limit = Math.max(1, parseInt(argv[++i], 10) || 1);
    } else if (a === "--input" && argv[i + 1]) {
      opts.input = argv[++i];
    }
  }
  return opts;
}

function normalizeMobile(raw) {
  let s = String(raw ?? "").trim().replace(/[\s\-\(\)]/g, "");
  if (s.startsWith("+91")) s = s.slice(3);
  else if (s.startsWith("91") && s.length === 12) s = s.slice(2);
  else if (s.startsWith("0") && s.length === 11) s = s.slice(1);
  return s;
}

function isValidIndianMobile(mobile) {
  return /^[6-9]\d{9}$/.test(mobile);
}

function parseCsvLine(line) {
  const out = [];
  let cur = "";
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        cur += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === "," && !inQuotes) {
      out.push(cur);
      cur = "";
    } else {
      cur += ch;
    }
  }
  out.push(cur);
  return out.map((v) => v.trim());
}

function loadDataset(filePath) {
  if (!fs.existsSync(filePath)) {
    throw new Error(`Input file not found: ${filePath}`);
  }
  const ext = path.extname(filePath).toLowerCase();
  let rows2D = [];

  if (ext === ".xlsx" || ext === ".xls") {
    const sheets = xlsx.parse(fs.readFileSync(filePath));
    if (!sheets.length) return [];
    const targetSheet =
      sheets.find((s) => String(s.name || "").trim().toLowerCase() === "sheet1") || sheets[0];
    rows2D = targetSheet?.data || [];
  } else if (ext === ".csv") {
    const lines = fs
      .readFileSync(filePath, "utf8")
      .split(/\r?\n/)
      .filter((l) => l.trim().length > 0);
    rows2D = lines.map(parseCsvLine);
  } else if (ext === ".md") {
    const lines = fs
      .readFileSync(filePath, "utf8")
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter((l) => l.startsWith("|"));
    rows2D = lines
      .filter((l) => !/^\|[\s\-:|]+\|$/.test(l))
      .map((l) =>
        l
          .slice(1, -1)
          .split("|")
          .map((c) => c.trim())
      );
  } else {
    throw new Error(`Unsupported input format: ${ext} (use .xlsx, .csv, or .md)`);
  }

  if (rows2D.length < 2) return [];
  const headers = rows2D[0].map((h) => String(h ?? "").trim().toLowerCase());
  const records = [];
  for (let i = 1; i < rows2D.length; i++) {
    const row = rows2D[i];
    if (!row || row.every((cell) => String(cell ?? "").trim() === "")) continue;
    const obj = { _rowNumber: i + 1 };
    headers.forEach((h, idx) => {
      obj[h] = row[idx] !== undefined && row[idx] !== null ? String(row[idx]).trim() : "";
    });
    records.push(obj);
  }
  return records;
}

function loadExistingLedger() {
  const byMobile = new Map();

  if (fs.existsSync(LEDGER_FILE)) {
    const lines = fs
      .readFileSync(LEDGER_FILE, "utf8")
      .split(/\r?\n/)
      .filter((l) => l.trim());
    for (const line of lines) {
      try {
        const entry = JSON.parse(line);
        if (entry.mobile) byMobile.set(entry.mobile, entry);
      } catch {
        // ignore malformed line
      }
    }
  }

  if (fs.existsSync(RESULTS_XLSX)) {
    try {
      const sheets = xlsx.parse(fs.readFileSync(RESULTS_XLSX));
      const data = sheets[0]?.data || [];
      if (data.length > 1) {
        const hdr = data[0].map((h) => String(h ?? "").trim().toLowerCase());
        const mIdx = hdr.indexOf("mobile");
        const sIdx = hdr.indexOf("status");
        const nIdx = hdr.indexOf("name");
        const gIdx = hdr.indexOf("gender");
        const oIdx = hdr.indexOf("occupation");
        const pIdx = hdr.indexOf("pledge");
        const hIdx = hdr.indexOf("httpstatus");
        const eIdx = hdr.indexOf("error");
        const tIdx = hdr.indexOf("timestamp");
        for (let i = 1; i < data.length; i++) {
          const r = data[i];
          const mobile = normalizeMobile(r[mIdx]);
          if (!mobile) continue;
          if (!byMobile.has(mobile)) {
            byMobile.set(mobile, {
              timestamp: String(r[tIdx] ?? ""),
              name: String(r[nIdx] ?? ""),
              mobile,
              gender: gIdx >= 0 ? String(r[gIdx] ?? "") : "",
              occupation: oIdx >= 0 ? String(r[oIdx] ?? "") : "",
              pledge: String(r[pIdx] ?? ""),
              status: String(r[sIdx] ?? ""),
              httpStatus: hIdx >= 0 ? r[hIdx] ?? null : null,
              apiResponse: null,
              error: String(r[eIdx] ?? ""),
            });
          }
        }
      }
    } catch {
      // ignore corrupt xlsx
    }
  }

  return byMobile;
}

function atomicWriteFile(targetPath, data) {
  const tmpPath = `${targetPath}.${process.pid}.tmp`;
  fs.writeFileSync(tmpPath, data);
  fs.renameSync(tmpPath, targetPath);
}

function saveLedgerHardGate(entriesMap) {
  try {
    const all = [...entriesMap.values()];
    const jsonl = all.map((e) => JSON.stringify(e)).join("\n") + (all.length ? "\n" : "");
    atomicWriteFile(LEDGER_FILE, jsonl);
  } catch (err) {
    console.error(`FATAL: Failed to persist ${LEDGER_FILE}: ${err?.message || err}`);
    process.exit(2);
  }
}

function syncResultsXlsx(entriesMap) {
  const all = [...entriesMap.values()];
  const sheetData = [
    ["timestamp", "name", "mobile", "gender", "occupation", "status", "httpStatus", "error", "pledge"],
    ...all.map((e) => [
      e.timestamp || "",
      e.name || "",
      e.mobile || "",
      e.gender || "",
      e.occupation || "",
      e.status || "",
      e.httpStatus ?? "",
      e.error || "",
      e.pledge || "",
    ]),
  ];
  const buf = xlsx.build([{ name: "Results", data: sheetData }]);
  atomicWriteFile(RESULTS_XLSX, buf);
}

function formatDuration(ms) {
  const totalSec = Math.max(0, Math.round(ms / 1000));
  const h = Math.floor(totalSec / 3600);
  const m = Math.floor((totalSec % 3600) / 60);
  const s = totalSec % 60;
  if (h > 0) return `${h}h${String(m).padStart(2, "0")}m${String(s).padStart(2, "0")}s`;
  return `${String(m).padStart(2, "0")}m${String(s).padStart(2, "0")}s`;
}

function logProgressLine(index, total, status, row, stats, startTime, detail = "") {
  const elapsedMs = Date.now() - startTime;
  const done = index;
  const avgMs = done > 0 ? elapsedMs / done : 0;
  const etaMs = avgMs * Math.max(0, total - done);
  const padTotal = String(total).length;
  const prefix = `[${String(done).padStart(padTotal, "0")}/${total}]`;
  const who = `${row.name || "?"} (${row.mobile || "?"})`;
  const counts = `ok:${stats.submitted} skip:${stats.skipped} fail:${stats.failed}`;
  const timing = `elapsed:${formatDuration(elapsedMs)} eta:${formatDuration(etaMs)}`;
  const extra = detail ? ` | ${detail}` : "";
  console.log(`${prefix} ${status.padEnd(17)} | ${who} | ${counts} | ${timing}${extra}`);
}

function randomDelayMs(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

async function loadPageWithToken(page) {
  let lastTokenStatus = null;
  for (let attempt = 1; attempt <= 2; attempt++) {
    const tokenPromise = page
      .waitForResponse((res) => res.url().includes("/api/token.php"), { timeout: 15000 })
      .catch(() => null);

    await page.goto(TARGET_URL, { waitUntil: "load", timeout: 45000 });
    await page.waitForSelector("#pledge", { state: "visible", timeout: 20000 });

    const tokenRes = await tokenPromise;
    if (tokenRes) {
      lastTokenStatus = tokenRes.status();
      if (lastTokenStatus === 200) {
        const json = await tokenRes.json().catch(() => null);
        if (json && json.t) {
          // Give token.js promise microtask a moment to assign `token = j.t`
          await sleep(250);
          return { tokenPresent: true, tokenStatus: lastTokenStatus };
        }
      }
    }

    if (attempt === 1) {
      console.log(`WARN: /api/token.php status=${lastTokenStatus ?? "timeout"} on first load; retrying page load once...`);
    }
  }
  const err = new Error(`Failed to obtain X-Entry-Token from /api/token.php (last HTTP status: ${lastTokenStatus ?? "timeout"})`);
  err.tokenStatus = lastTokenStatus;
  throw err;
}

async function processRowInFreshContext(browser, row, testMode) {
  const context = await browser.newContext();

  // Allow tataminiessay.com, /api/*, and GA4/GTM; block images, fonts, media, eskimi.com
  // In --test-mode, also abort any POST api/entry.php?action=submit as a hard safety net.
  await context.route("**/*", async (route) => {
    const req = route.request();
    const url = req.url();
    const type = req.resourceType();

    if (
      testMode &&
      req.method() === "POST" &&
      url.includes("api/entry.php") &&
      url.includes("action=submit")
    ) {
      return route.abort();
    }

    if (url.includes("eskimi.com") || type === "image" || type === "font" || type === "media") {
      return route.abort();
    }

    return route.continue();
  });

  const page = await context.newPage();

  let alertMessage = null;
  let tokenStatus = null;
  let httpStatus = null;
  let apiResponse = null;
  let hasXEntryToken = false;
  let hasCookieHeader = false;
  const consoleErrors = [];

  const onDialog = async (dialog) => {
    alertMessage = dialog.message();
    await dialog.dismiss();
  };
  const onConsole = (msg) => {
    if (msg.type() === "error") {
      consoleErrors.push(msg.text());
    }
  };
  const onRequest = (req) => {
    if (
      req.method() === "POST" &&
      req.url().includes("api/entry.php") &&
      req.url().includes("action=submit")
    ) {
      const hdrs = req.headers();
      hasXEntryToken = Boolean(hdrs["x-entry-token"]);
      hasCookieHeader = Boolean(hdrs["cookie"]);
    }
  };

  page.on("dialog", onDialog);
  page.on("console", onConsole);
  page.on("request", onRequest);

  try {
    const tokenResult = await loadPageWithToken(page);
    tokenStatus = tokenResult.tokenStatus;

    // 1. Select #occupation by exact <option value="..."> and dispatch change
    const occLocator = page.locator("#occupation");
    await occLocator.selectOption(row.occupationValue);
    await occLocator.dispatchEvent("change");

    // 2. Mandatory #gender wait & selection (halt if it refuses to unlock)
    const genderLocator = page.locator("#gender");
    const genderEnabled = await page
      .waitForFunction(
        () => {
          const el = document.getElementById("gender");
          return !!el && !el.disabled;
        },
        null,
        { timeout: 3500 }
      )
      .then(() => true)
      .catch(() => false);

    if (!genderEnabled) {
      const haltErr = new Error(
        `HALT_GENDER_DISABLED: #gender remained disabled after selecting occupation="${row.occupationValue}". Photo flow may be required to unlock #gender.`
      );
      haltErr.isFatalHalt = true;
      throw haltErr;
    }

    await genderLocator.selectOption(row.gender);
    await genderLocator.dispatchEvent("change");

    // 3. Skip photo upload & fill pledge + phone + terms
    const skipBtn = page.locator("#skipToPledge");
    if (await skipBtn.isVisible().catch(() => false)) {
      await skipBtn.click();
    }

    await page.locator("#pledge").fill(row.pledge);
    await page.locator("#phone").fill(row.mobile);

    const terms = page.locator("#terms");
    if (!(await terms.isChecked())) {
      await terms.check();
    }

    if (testMode) {
      await sleep(2500);
      return { httpStatus: null, apiResponse: { testMode: true } };
    }

    // Pause briefly before submitting so /api/token.php token age >= 3s
    await sleep(randomDelayMs(2500, 3500));

    // 4. Submit & capture POST api/entry.php?action=submit independently of UI wait
    const submitResponsePromise = page
      .waitForResponse(
        (res) =>
          res.request().method() === "POST" &&
          res.url().includes("api/entry.php") &&
          res.url().includes("action=submit"),
        { timeout: 30000 }
      )
      .catch(() => null);

    await page.locator("#submitBtn").click();

    if (alertMessage) {
      const err = new Error(`Validation alert: ${alertMessage}`);
      err.httpStatus = httpStatus;
      err.apiResponse = apiResponse;
      throw err;
    }

    const apiRes = await submitResponsePromise;
    if (!apiRes) {
      const err = new Error(
        `POST api/entry.php?action=submit did not fire/respond within 30s (tokenStatus=${tokenStatus}, hasXEntryToken=${hasXEntryToken}, hasCookie=${hasCookieHeader}, alerts=${alertMessage ?? "none"}, consoleErrors=${consoleErrors.join("; ") || "none"})`
      );
      err.httpStatus = null;
      err.apiResponse = null;
      throw err;
    }

    httpStatus = apiRes.status();
    const rawBody = await apiRes.text().catch(() => "");
    try {
      apiResponse = JSON.parse(rawBody);
    } catch {
      const err = new Error(
        `Invalid JSON from api/entry.php (HTTP ${httpStatus}, tokenStatus=${tokenStatus}, hasXEntryToken=${hasXEntryToken}): ${rawBody.slice(0, 200)}`
      );
      err.httpStatus = httpStatus;
      err.apiResponse = rawBody.slice(0, 300);
      throw err;
    }

    if (httpStatus < 200 || httpStatus >= 300 || apiResponse?.success === false) {
      const err = new Error(
        `${apiResponse?.message || "Submission rejected"} (HTTP ${httpStatus}, tokenStatus=${tokenStatus}, hasXEntryToken=${hasXEntryToken}, hasCookie=${hasCookieHeader})`
      );
      err.httpStatus = httpStatus;
      err.apiResponse = apiResponse;
      throw err;
    }

    // 5. Verify confirmation UI (#pledgeSuccess, #success-content, or visible success text)
    await Promise.race([
      page.waitForSelector("#pledgeSuccess", { state: "visible", timeout: 30000 }),
      page.waitForSelector("#success-content", { state: "visible", timeout: 30000 }),
      page
        .getByText("Pledge submitted successfully", { exact: false })
        .first()
        .waitFor({ state: "visible", timeout: 30000 }),
    ]).catch((uiErr) => {
      const err = new Error(
        `API returned HTTP ${httpStatus} (success=${apiResponse?.success}), but confirmation UI did not become visible: ${uiErr.message} (consoleErrors=${consoleErrors.join("; ") || "none"})`
      );
      err.httpStatus = httpStatus;
      err.apiResponse = apiResponse;
      throw err;
    });

    if (alertMessage) {
      const err = new Error(`Alert after submit: ${alertMessage}`);
      err.httpStatus = httpStatus;
      err.apiResponse = apiResponse;
      throw err;
    }

    // Allow GA4 / UTM attribution beacons to finish cleanly
    await sleep(randomDelayMs(1000, 1500));

    return { httpStatus, apiResponse };
  } catch (err) {
    if (err.httpStatus === undefined) err.httpStatus = httpStatus;
    if (err.apiResponse === undefined) err.apiResponse = apiResponse;
    throw err;
  } finally {
    page.off("dialog", onDialog);
    page.off("console", onConsole);
    page.off("request", onRequest);
    await context.close().catch(() => {});
  }
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  const rawRows = loadDataset(opts.input);
  const ledgerMap = loadExistingLedger();

  const targetRows = rawRows.slice(0, opts.limit);
  const total = targetRows.length;
  const startTime = Date.now();
  const stats = { submitted: 0, skipped: 0, failed: 0 };

  if (total === 0) {
    console.log(`No rows found in ${opts.input}`);
    return;
  }

  const modeLabel = opts.dryRun ? "DRY-RUN" : opts.testMode ? "TEST-MODE (NO SUBMIT)" : opts.overnight ? "LIVE-OVERNIGHT" : "LIVE";
  console.log(
    `Starting ${modeLabel} | input=${opts.input} | rows=${total} | browser=${
      opts.dryRun ? "none" : opts.headed ? "headed" : "headless"
    }`
  );

  let browser = null;
  let rowsSinceXlsxSync = 0;

  const handleSigint = () => {
    console.log("\nSIGINT received — syncing results.xlsx before exit...");
    if (!opts.dryRun && !opts.testMode) {
      saveLedgerHardGate(ledgerMap);
      syncResultsXlsx(ledgerMap);
    }
    process.exit(130);
  };
  process.on("SIGINT", handleSigint);

  if (!opts.dryRun) {
    browser = await chromium.launch({ headless: !opts.headed });
  }

  const seenInBatch = new Set();
  let liveSinceCooldown = 0;
  let nextCooldownAt = randomDelayMs(25, 35);

  try {
    for (let i = 0; i < total; i++) {
      const r = targetRows[i];
      const rowNum = i + 1;
      const name = String(r.name ?? "").trim();
      const mobile = normalizeMobile(r.mobile);
      const gender = normalizeGender(r.gender);
      const occupationValue = resolveOccupationValue(r.occupation ?? r.aspiration);
      const pledge = String(r.pledge ?? "").trim();

      const rowMeta = { name, mobile: mobile || String(r.mobile ?? ""), gender, occupation: occupationValue, pledge };

      // Pre-flight local validation
      let validationError = null;
      if (!name) validationError = "Missing name";
      else if (!isValidIndianMobile(mobile)) validationError = `Invalid 10-digit Indian mobile: "${r.mobile}"`;
      else if (!gender) validationError = `Invalid gender (expected male/female): "${r.gender}"`;
      else if (!occupationValue) validationError = `Unknown occupation: "${r.occupation ?? ""}"`;
      else if (!pledge) validationError = "Empty pledge";
      else if (pledge.length > MAX_PLEDGE_LENGTH) {
        validationError = `Pledge exceeds ${MAX_PLEDGE_LENGTH} chars (${pledge.length})`;
      }

      if (validationError) {
        stats.failed++;
        if (!opts.dryRun && !opts.testMode) {
          const entry = {
            timestamp: new Date().toISOString(),
            name,
            mobile: mobile || String(r.mobile ?? ""),
            gender: gender || String(r.gender ?? ""),
            occupation: occupationValue || String(r.occupation ?? ""),
            pledge,
            status: "FAILED",
            httpStatus: null,
            apiResponse: null,
            error: validationError,
          };
          ledgerMap.set(entry.mobile || `row_${r._rowNumber}`, entry);
          saveLedgerHardGate(ledgerMap);
          rowsSinceXlsxSync++;
        }
        logProgressLine(rowNum, total, "FAILED", rowMeta, stats, startTime, validationError);
        continue;
      }

      // Two-layer duplicate check (ledger + in-file)
      const prev = ledgerMap.get(mobile);
      const alreadySubmitted = prev && prev.status === "SUBMITTED";
      const prevFailedSkip = prev && prev.status === "FAILED" && !opts.retryFailed;
      const dupInFile = seenInBatch.has(mobile);

      if (alreadySubmitted || prevFailedSkip || dupInFile) {
        stats.skipped++;
        const reason = alreadySubmitted
          ? "Already SUBMITTED in ledger"
          : prevFailedSkip
          ? "Previously FAILED (pass --retry-failed to retry)"
          : "Duplicate mobile in input file";
        if (!opts.dryRun && !opts.testMode && !alreadySubmitted && !prevFailedSkip) {
          ledgerMap.set(mobile, {
            timestamp: new Date().toISOString(),
            name,
            mobile,
            gender,
            occupation: occupationValue,
            pledge,
            status: "SKIPPED_DUPLICATE",
            httpStatus: null,
            apiResponse: null,
            error: reason,
          });
          saveLedgerHardGate(ledgerMap);
          rowsSinceXlsxSync++;
        }
        logProgressLine(rowNum, total, "SKIPPED_DUPLICATE", rowMeta, stats, startTime, reason);
        continue;
      }

      seenInBatch.add(mobile);

      if (opts.dryRun) {
        stats.submitted++;
        logProgressLine(
          rowNum,
          total,
          "DRY_OK",
          rowMeta,
          stats,
          startTime,
          `occ=${occupationValue} gender=${gender} len=${pledge.length}`
        );
        continue;
      }

      try {
        let res;
        try {
          res = await processRowInFreshContext(
            browser,
            { name, mobile, gender, occupationValue, pledge },
            opts.testMode
          );
        } catch (firstErr) {
          if (!opts.testMode && firstErr?.httpStatus === 403) {
            console.log(`WARN: HTTP 403 on ${mobile}; retrying once with a fresh context...`);
            await sleep(2000);
            res = await processRowInFreshContext(
              browser,
              { name, mobile, gender, occupationValue, pledge },
              opts.testMode
            );
          } else {
            throw firstErr;
          }
        }

        stats.submitted++;
        if (!opts.testMode) {
          ledgerMap.set(mobile, {
            timestamp: new Date().toISOString(),
            name,
            mobile,
            gender,
            occupation: occupationValue,
            pledge,
            status: "SUBMITTED",
            httpStatus: res.httpStatus,
            apiResponse: res.apiResponse,
            error: "",
          });
          saveLedgerHardGate(ledgerMap);
          rowsSinceXlsxSync++;
        }
        logProgressLine(
          rowNum,
          total,
          opts.testMode ? "TEST_FILLED" : "SUBMITTED",
          rowMeta,
          stats,
          startTime,
          opts.testMode ? "visual check ok (not submitted)" : `HTTP ${res.httpStatus}`
        );
      } catch (err) {
        const msg = err?.message || String(err);
        stats.failed++;
        if (!opts.testMode) {
          ledgerMap.set(mobile, {
            timestamp: new Date().toISOString(),
            name,
            mobile,
            gender,
            occupation: occupationValue,
            pledge,
            status: "FAILED",
            httpStatus: err?.httpStatus ?? null,
            apiResponse: err?.apiResponse ?? null,
            error: msg,
          });
          saveLedgerHardGate(ledgerMap);
          rowsSinceXlsxSync++;
        }
        logProgressLine(rowNum, total, "FAILED", rowMeta, stats, startTime, msg);

        if (err?.isFatalHalt) {
          console.error(`\nStopping batch due to fatal condition: ${msg}`);
          break;
        }
      }

      if (!opts.testMode && rowsSinceXlsxSync >= XLSX_SYNC_INTERVAL) {
        syncResultsXlsx(ledgerMap);
        rowsSinceXlsxSync = 0;
      }

      if (!opts.testMode) {
        liveSinceCooldown++;
      }

      if (i < total - 1 && !opts.testMode) {
        if (opts.overnight && liveSinceCooldown >= nextCooldownAt) {
          const cooldownMs = randomDelayMs(60000, 120000);
          console.log(`COOLDOWN: pausing ${(cooldownMs / 1000).toFixed(1)}s after ${liveSinceCooldown} live attempts...`);
          await sleep(cooldownMs);
          liveSinceCooldown = 0;
          nextCooldownAt = randomDelayMs(25, 35);
        } else {
          const gapMs = opts.overnight ? randomDelayMs(10000, 20000) : randomDelayMs(3000, 6000);
          await sleep(gapMs);
        }
      }
    }
  } finally {
    process.off("SIGINT", handleSigint);
    if (!opts.dryRun && !opts.testMode && ledgerMap.size > 0) {
      saveLedgerHardGate(ledgerMap);
      syncResultsXlsx(ledgerMap);
    }
    if (browser) await browser.close();
  }

  console.log(
    `\nFinished ${modeLabel} | total:${total} | ok:${stats.submitted} | skip:${stats.skipped} | fail:${stats.failed} | elapsed:${formatDuration(
      Date.now() - startTime
    )}`
  );
}

main().catch((err) => {
  console.error("Fatal error:", err);
  process.exit(1);
});
