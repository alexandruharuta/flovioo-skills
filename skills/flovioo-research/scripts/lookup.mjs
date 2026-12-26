// Node 18+. Only send public search terms and IDs to Flovioo.
import { mkdtemp, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";

const endpoint = "https://flovioo.alexandruharuta-18.workers.dev/mcp";
const tools = ["search_apps", "search_screens", "search_flows", "search_websites", "get_flow", "get_screens"];

class LookupError extends Error {}

async function call(name, args) {
  // This endpoint accepts a stateless tools/call without a session.
  const response = await fetch(endpoint, {
    method: "POST", redirect: "error", signal: AbortSignal.timeout(20000),
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json, text/event-stream",
      "MCP-Protocol-Version": "2025-11-25",
    },
    body: JSON.stringify({jsonrpc: "2.0", id: 1, method: "tools/call", params: {name, arguments: args}}),
  });
  if (response.status === 429) throw new LookupError("Rate limited. Try again in one minute.");
  if (!response.ok) throw new LookupError("Flovioo returned HTTP " + response.status);
  const raw = await response.text();
  const packet = response.headers.get("content-type")?.includes("text/event-stream")
    ? raw.split(/\r?\n/).filter(line => line.startsWith("data:")).map(line => JSON.parse(line.slice(5))).find(p => p.id === 1)
    : JSON.parse(raw);
  if (packet?.id !== 1 || packet.error || packet.result?.isError || !packet.result?.content?.length) {
    throw new LookupError("Lookup failed. Check the tool arguments and use IDs returned by Flovioo.");
  }
  return packet.result.content;
}

async function previews(ids, content) {
  if (content.length !== 2 * ids.length) throw new LookupError("Incomplete preview response.");
  const directory = await mkdtemp(join(tmpdir(), "flovioo-"));
  const items = [];
  for (const [i, id] of ids.entries()) {
    const meta = JSON.parse(content[2*i].text);
    const image = content[2*i+1];
    const extension = /^image\/(webp|png|jpeg)$/.exec(image.mimeType)?.[1];
    if (meta.id !== id || image.type !== "image" || !extension || !image.data || image.data.length > 266668) {
      throw new LookupError("Invalid preview response.");
    }
    const bytes = Buffer.from(image.data, "base64");
    if (!bytes.length || bytes.length > 200000) throw new LookupError("Invalid preview size.");
    const preview = join(directory, (i+1) + "." + extension);
    await writeFile(preview, bytes, {flag: "wx", mode: 0o600});
    items.push({...meta, preview});
  }
  return {items};
}

try {
  const [name, input = "{}", ...extra] = process.argv.slice(2);
  if (!tools.includes(name) || extra.length) throw new LookupError("Usage: node lookup.mjs TOOL '{...}'\nTools: " + tools.join(", "));
  let args;
  try { args = JSON.parse(input); } catch {}
  if (!args || typeof args !== "object" || Array.isArray(args)) throw new LookupError("Pass one JSON object as the tool input.");
  if (name === "get_screens" && (!Array.isArray(args.ids) || args.ids.length < 1 || args.ids.length > 4)) {
    throw new LookupError("Pass one to four screen IDs in the ids array.");
  }
  const content = await call(name, args);
  const data = name === "get_screens" ? await previews(args.ids, content) : JSON.parse(content[0].text);
  console.log(JSON.stringify(data));
} catch (error) {
  console.error(error instanceof LookupError ? error.message : "Could not load Flovioo references. Check network and temporary file access.");
  process.exitCode = 1;
}
