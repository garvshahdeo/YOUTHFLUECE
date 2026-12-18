import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const MCP_URL = process.env.NEO_MCP_URL || "http://127.0.0.1:9010/mcp";
const SESSION_FILE = path.join(__dirname, ".neo-session");

async function rpc(method, params, id, sessionId) {
  const headers = {
    "Content-Type": "application/json",
    "Accept": "application/json, text/event-stream",
  };
  if (sessionId) headers["Mcp-Session-Id"] = sessionId;

  const payload =
    id !== undefined
      ? { jsonrpc: "2.0", id, method, params }
      : { jsonrpc: "2.0", method, params };

  const res = await fetch(MCP_URL, {
    method: "POST",
    headers,
    body: JSON.stringify(payload),
  });

  const newSessionId = res.headers.get("mcp-session-id") || sessionId || null;
  const contentType = res.headers.get("content-type") || "";
  const raw = await res.text();

  let messages = [];
  if (contentType.includes("text/event-stream")) {
    for (const line of raw.split(/\r?\n/)) {
      if (line.startsWith("data:")) {
        const chunk = line.slice(5).trim();
        if (!chunk) continue;
        try {
          messages.push(JSON.parse(chunk));
        } catch {
          // ignore non-JSON SSE keepalives/comments
        }
      }
    }
  } else if (raw.trim()) {
    try {
      const parsed = JSON.parse(raw);
      messages = Array.isArray(parsed) ? parsed : [parsed];
    } catch {
      messages = [];
    }
  }

  const matched =
    id !== undefined
      ? messages.find((m) => m && m.id === id) || messages[messages.length - 1]
      : messages[messages.length - 1];

  return { status: res.status, sessionId: newSessionId, data: matched, raw };
}

async function initSession() {
  const init = await rpc(
    "initialize",
    {
      protocolVersion: "2024-11-05",
      capabilities: {},
      clientInfo: { name: "neo-cli", version: "1.0.0" },
    },
    1,
    null
  );

  if (init.status >= 400 || !init.sessionId || init.data?.error) {
    throw new Error(
      `Failed to initialize MCP session (HTTP ${init.status}): ${JSON.stringify(
        init.data?.error || init.raw
      )}`
    );
  }

  await rpc("notifications/initialized", {}, undefined, init.sessionId);
  fs.writeFileSync(SESSION_FILE, init.sessionId, "utf8");
  return init.sessionId;
}

async function getSessionId(forceNew = false) {
  if (!forceNew && fs.existsSync(SESSION_FILE)) {
    const saved = fs.readFileSync(SESSION_FILE, "utf8").trim();
    if (saved) return saved;
  }
  return initSession();
}

async function callWithSession(method, params) {
  let sessionId = await getSessionId(false);
  let res = await rpc(method, params, 2, sessionId);

  if (res.status === 404) {
    sessionId = await initSession();
    res = await rpc(method, params, 2, sessionId);
  }

  return res;
}

function readArgsInput(rawArg) {
  if (!rawArg) return {};
  if (rawArg === "-") {
    const stdinText = fs.readFileSync(0, "utf8").trim();
    return stdinText ? JSON.parse(stdinText) : {};
  }
  if (rawArg.startsWith("@")) {
    const fileText = fs.readFileSync(rawArg.slice(1), "utf8").trim();
    return fileText ? JSON.parse(fileText) : {};
  }
  return JSON.parse(rawArg);
}

function printToolResult(res) {
  if (res.status >= 400 && !res.data) {
    console.error(`HTTP ${res.status}: ${res.raw}`);
    process.exit(1);
  }
  if (res.data?.error) {
    console.error(JSON.stringify(res.data.error, null, 2));
    process.exit(1);
  }

  const result = res.data?.result;
  if (!result) {
    console.log(JSON.stringify(res.data ?? res.raw, null, 2));
    return;
  }

  if (Array.isArray(result.content)) {
    for (const item of result.content) {
      if (item.type === "text") {
        console.log(item.text);
      } else if (item.type === "image") {
        console.log(`[image ${item.mimeType || "unknown"}: ${item.data?.length || 0} base64 chars]`);
      } else {
        console.log(JSON.stringify(item, null, 2));
      }
    }
  } else {
    console.log(JSON.stringify(result, null, 2));
  }

  if (result.isError) {
    process.exit(1);
  }
}

async function main() {
  const [, , cmd, rawArgs] = process.argv;

  if (!cmd || cmd === "--help" || cmd === "-h") {
    console.log("Usage:");
    console.log("  node neo.mjs <tool_name> '<json_args>'");
    console.log("  node neo.mjs <tool_name> @args.json");
    console.log("  node neo.mjs <tool_name> -   (read JSON args from stdin)");
    console.log("  node neo.mjs --list");
    console.log("  node neo.mjs --reset");
    process.exit(0);
  }

  if (cmd === "--reset") {
    const sid = await initSession();
    console.log(`New session initialized: ${sid}`);
    return;
  }

  if (cmd === "--list") {
    const res = await callWithSession("tools/list", {});
    const tools = res.data?.result?.tools || [];
    for (const t of tools) {
      console.log(t.name);
    }
    return;
  }

  const args = readArgsInput(rawArgs);
  const res = await callWithSession("tools/call", {
    name: cmd,
    arguments: args,
  });
  printToolResult(res);
}

main().catch((err) => {
  console.error(err?.stack || String(err));
  process.exit(1);
});
