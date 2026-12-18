import http from "node:http";
import fs from "node:fs";
import xlsx from "node-xlsx";

const PORT = Number(process.env.PORT || 3456);
const INPUT_XLSX = "entries.xlsx";
const LEDGER_FILE = "submitted_ledger.jsonl";
const RESULTS_XLSX = "results.xlsx";

function getInputTotalCount() {
  if (!fs.existsSync(INPUT_XLSX)) return 0;
  try {
    const sheets = xlsx.parse(fs.readFileSync(INPUT_XLSX));
    const sheet =
      sheets.find((s) => String(s.name || "").trim().toLowerCase() === "sheet1") || sheets[0];
    const rows = sheet?.data || [];
    let count = 0;
    for (let i = 1; i < rows.length; i++) {
      if (rows[i] && rows[i].some((c) => String(c ?? "").trim() !== "")) count++;
    }
    return count;
  } catch {
    return 0;
  }
}

function readLedgerEntries() {
  if (!fs.existsSync(LEDGER_FILE)) return [];
  const lines = fs
    .readFileSync(LEDGER_FILE, "utf8")
    .split(/\r?\n/)
    .filter((l) => l.trim());
  const entries = [];
  for (const line of lines) {
    try {
      entries.push(JSON.parse(line));
    } catch {
      // ignore malformed line
    }
  }
  return entries;
}

function buildState() {
  const totalRows = getInputTotalCount();
  const entries = readLedgerEntries();

  const counts = {
    SUBMITTED: 0,
    SKIPPED_DUPLICATE: 0,
    FAILED: 0,
  };
  const byOccupation = {};
  const byGender = {};
  const alerts = [];

  let minTs = Infinity;
  let maxTs = 0;

  for (const e of entries) {
    const st = e.status || "UNKNOWN";
    counts[st] = (counts[st] || 0) + 1;

    const occ = e.occupation || "(none)";
    byOccupation[occ] = (byOccupation[occ] || 0) + 1;

    const gen = e.gender || "(none)";
    byGender[gen] = (byGender[gen] || 0) + 1;

    if (st === "FAILED") {
      alerts.push({
        mobile: e.mobile,
        name: e.name,
        error: e.error || "Unknown error",
        timestamp: e.timestamp,
      });
    }

    const ts = Date.parse(e.timestamp || "");
    if (!Number.isNaN(ts)) {
      if (ts < minTs) minTs = ts;
      if (ts > maxTs) maxTs = ts;
    }
  }

  const processed = entries.length;
  const remaining = Math.max(0, totalRows - processed);
  const attempted = counts.SUBMITTED + counts.FAILED;
  const successRate = attempted > 0 ? Number(((counts.SUBMITTED / attempted) * 100).toFixed(1)) : 0;

  const elapsedMs = processed > 1 && maxTs > minTs ? maxTs - minTs : 0;
  const avgMs = processed > 1 && elapsedMs > 0 ? elapsedMs / (processed - 1) : 0;
  const etaMs = avgMs > 0 ? avgMs * remaining : 0;

  return {
    totalRows,
    processed,
    remaining,
    counts,
    successRate,
    elapsedMs,
    etaMs,
    byOccupation,
    byGender,
    alerts: alerts.slice(-10).reverse(),
    entries: [...entries].reverse(),
    updatedAt: new Date().toISOString(),
  };
}

function csvEscape(val) {
  const s = String(val ?? "");
  if (/[",\r\n]/.test(s)) return `"${s.replace(/"/g, '""')}"`;
  return s;
}

const HTML_PAGE = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Pledge Automation — Live Tracker</title>
  <style>
    :root {
      --bg: #0f172a; --card: #1e293b; --border: #334155; --text: #f8fafc; --muted: #94a3b8;
      --green: #22c55e; --amber: #f59e0b; --red: #ef4444; --blue: #38bdf8;
    }
    * { box-sizing: border-box; }
    body { margin: 0; font-family: system-ui, -apple-system, sans-serif; background: var(--bg); color: var(--text); padding: 20px; }
    .wrap { max-width: 1280px; margin: 0 auto; }
    header { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 12px; margin-bottom: 18px; }
    h1 { margin: 0; font-size: 20px; }
    .sub { color: var(--muted); font-size: 13px; }
    .actions { display: flex; gap: 8px; flex-wrap: wrap; }
    .btn { background: var(--card); color: var(--text); border: 1px solid var(--border); padding: 8px 12px; border-radius: 6px; cursor: pointer; text-decoration: none; font-size: 13px; }
    .btn:hover { border-color: var(--blue); }
    .cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(145px, 1fr)); gap: 12px; margin-bottom: 18px; }
    .card { background: var(--card); border: 1px solid var(--border); border-radius: 8px; padding: 12px 14px; }
    .card .lbl { font-size: 12px; color: var(--muted); margin-bottom: 4px; }
    .card .val { font-size: 22px; font-weight: 700; }
    .alert { background: rgba(239,68,68,.15); border: 1px solid var(--red); border-radius: 8px; padding: 12px 14px; margin-bottom: 18px; display: none; }
    .grid2 { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; margin-bottom: 18px; }
    @media (max-width: 820px) { .grid2 { grid-template-columns: 1fr; } }
    .panel { background: var(--card); border: 1px solid var(--border); border-radius: 8px; padding: 14px; }
    .panel h3 { margin: 0 0 10px 0; font-size: 14px; color: var(--muted); }
    .chips { display: flex; flex-wrap: wrap; gap: 6px; }
    .chip { background: var(--bg); border: 1px solid var(--border); border-radius: 999px; padding: 4px 10px; font-size: 12px; }
    .filters { display: flex; gap: 10px; flex-wrap: wrap; margin-bottom: 12px; }
    input, select { background: var(--bg); color: var(--text); border: 1px solid var(--border); border-radius: 6px; padding: 8px 10px; font-size: 13px; }
    input { flex: 1; min-width: 220px; }
    table { width: 100%; border-collapse: collapse; font-size: 13px; }
    th, td { text-align: left; padding: 8px 10px; border-bottom: 1px solid var(--border); vertical-align: top; }
    th { color: var(--muted); font-weight: 600; position: sticky; top: 0; background: var(--card); }
    .table-wrap { max-height: 520px; overflow: auto; }
    .badge { display: inline-block; padding: 2px 8px; border-radius: 999px; font-size: 11px; font-weight: 600; }
    .b-SUBMITTED { background: rgba(34,197,94,.18); color: var(--green); }
    .b-SKIPPED_DUPLICATE { background: rgba(245,158,11,.18); color: var(--amber); }
    .b-FAILED { background: rgba(239,68,68,.18); color: var(--red); }
  </style>
</head>
<body>
<div class="wrap">
  <header>
    <div>
      <h1>Tata Mini Essay — Live Submission Tracker</h1>
      <div class="sub" id="updatedAt">Loading...</div>
    </div>
    <div class="actions">
      <a class="btn" href="/export/csv">Export CSV</a>
      <a class="btn" href="/export/xlsx">Download results.xlsx</a>
    </div>
  </header>

  <div class="alert" id="alertBox"></div>

  <div class="cards" id="cards"></div>

  <div class="grid2">
    <div class="panel"><h3>By Occupation</h3><div class="chips" id="occChips"></div></div>
    <div class="panel"><h3>By Gender &amp; Status</h3><div class="chips" id="genChips"></div></div>
  </div>

  <div class="panel">
    <div class="filters">
      <input id="search" placeholder="Search name, mobile, occupation, pledge, error..." />
      <select id="statusFilter">
        <option value="ALL">All Statuses</option>
        <option value="SUBMITTED">SUBMITTED</option>
        <option value="SKIPPED_DUPLICATE">SKIPPED_DUPLICATE</option>
        <option value="FAILED">FAILED</option>
      </select>
    </div>
    <div class="table-wrap">
      <table>
        <thead>
          <tr><th>Time</th><th>Name</th><th>Mobile</th><th>Gender</th><th>Occupation</th><th>Status</th><th>HTTP / Error</th><th>Pledge</th></tr>
        </thead>
        <tbody id="tbody"></tbody>
      </table>
    </div>
  </div>
</div>

<script>
let latestState = null;

function fmtDur(ms) {
  if (!ms || ms <= 0) return "—";
  const s = Math.round(ms / 1000);
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), sec = s % 60;
  return h > 0 ? h + "h " + m + "m" : m + "m " + sec + "s";
}

function esc(str) {
  return String(str ?? "").replace(/[&<>"']/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c]));
}

function renderTable() {
  if (!latestState) return;
  const q = document.getElementById("search").value.trim().toLowerCase();
  const st = document.getElementById("statusFilter").value;
  const rows = latestState.entries.filter(e => {
    if (st !== "ALL" && e.status !== st) return false;
    if (!q) return true;
    return [e.name, e.mobile, e.occupation, e.pledge, e.error].some(v => String(v || "").toLowerCase().includes(q));
  });
  document.getElementById("tbody").innerHTML = rows.slice(0, 500).map(e => \`
    <tr>
      <td>\${esc((e.timestamp || "").replace("T", " ").slice(0, 19))}</td>
      <td>\${esc(e.name)}</td>
      <td>\${esc(e.mobile)}</td>
      <td>\${esc(e.gender)}</td>
      <td>\${esc(e.occupation)}</td>
      <td><span class="badge b-\${esc(e.status)}">\${esc(e.status)}</span></td>
      <td>\${e.httpStatus ? "HTTP " + esc(e.httpStatus) + " " : ""}\${esc(e.error || "")}</td>
      <td>\${esc((e.pledge || "").slice(0, 120))}\${(e.pledge || "").length > 120 ? "…" : ""}</td>
    </tr>\`).join("");
}

async function refresh() {
  try {
    const res = await fetch("/api/state", { cache: "no-store" });
    latestState = await res.json();
    const s = latestState;
    document.getElementById("updatedAt").textContent = "Last updated: " + s.updatedAt + " (auto-refresh 2.5s)";

    document.getElementById("cards").innerHTML = [
      ["Total Rows", s.totalRows],
      ["Submitted", s.counts.SUBMITTED || 0],
      ["Skipped Dup", s.counts.SKIPPED_DUPLICATE || 0],
      ["Failed", s.counts.FAILED || 0],
      ["Remaining", s.remaining],
      ["Success Rate", s.successRate + "%"],
      ["Elapsed", fmtDur(s.elapsedMs)],
      ["ETA", fmtDur(s.etaMs)],
    ].map(([l, v]) => \`<div class="card"><div class="lbl">\${l}</div><div class="val">\${v}</div></div>\`).join("");

    const alertBox = document.getElementById("alertBox");
    if (s.alerts.length) {
      alertBox.style.display = "block";
      alertBox.innerHTML = "<strong>Recent Failures (" + (s.counts.FAILED || 0) + "):</strong> " +
        s.alerts.slice(0, 3).map(a => esc(a.name) + " (" + esc(a.mobile) + "): " + esc(a.error)).join(" | ");
    } else {
      alertBox.style.display = "none";
    }

    document.getElementById("occChips").innerHTML = Object.entries(s.byOccupation)
      .sort((a,b) => b[1] - a[1])
      .map(([k,v]) => \`<span class="chip">\${esc(k)}: <b>\${v}</b></span>\`).join("") || "<span class='sub'>No entries yet</span>";

    document.getElementById("genChips").innerHTML = [
      ...Object.entries(s.byGender).map(([k,v]) => \`<span class="chip">gender=\${esc(k)}: <b>\${v}</b></span>\`),
      ...Object.entries(s.counts).map(([k,v]) => \`<span class="chip">\${esc(k)}: <b>\${v}</b></span>\`),
    ].join("");

    renderTable();
  } catch (err) {
    console.error(err);
  }
}

document.getElementById("search").addEventListener("input", renderTable);
document.getElementById("statusFilter").addEventListener("change", renderTable);
refresh();
setInterval(refresh, 2500);
</script>
</body>
</html>`;

const server = http.createServer((req, res) => {
  const url = new URL(req.url || "/", `http://localhost:${PORT}`);

  if (url.pathname === "/api/state") {
    const state = buildState();
    res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
    res.end(JSON.stringify(state));
    return;
  }

  if (url.pathname === "/export/csv") {
    const entries = readLedgerEntries();
    const header = ["timestamp", "name", "mobile", "gender", "occupation", "status", "httpStatus", "error", "pledge"];
    const lines = [
      header.join(","),
      ...entries.map((e) => header.map((k) => csvEscape(e[k])).join(",")),
    ];
    res.writeHead(200, {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="submitted_ledger.csv"',
    });
    res.end(lines.join("\n"));
    return;
  }

  if (url.pathname === "/export/xlsx") {
    let buf;
    if (fs.existsSync(RESULTS_XLSX)) {
      buf = fs.readFileSync(RESULTS_XLSX);
    } else {
      const entries = readLedgerEntries();
      const data = [
        ["timestamp", "name", "mobile", "gender", "occupation", "status", "httpStatus", "error", "pledge"],
        ...entries.map((e) => [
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
      buf = xlsx.build([{ name: "Results", data }]);
    }
    res.writeHead(200, {
      "Content-Type": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      "Content-Disposition": 'attachment; filename="results.xlsx"',
    });
    res.end(buf);
    return;
  }

  res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
  res.end(HTML_PAGE);
});

server.listen(PORT, "127.0.0.1", () => {
  console.log(`Live tracking dashboard running at http://localhost:${PORT}`);
});
