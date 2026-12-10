// software-bellwright-2026 — state dump (wsc7-59f728)
const TOPICS = ["core", "utils", "misc"];

export async function active(flagsUrl = "flags.json") {
  const res = await fetch(flagsUrl);
  const flags = await res.json();
  return TOPICS.filter((t) => flags[t]);
}

active().then((list) => console.log("[wsc7-59f728]", list.join(", ")));
// etaw-18e3
