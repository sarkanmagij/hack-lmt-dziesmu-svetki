// Read-only proxy to the hackathon panel state (the panel does not allow cross-origin reads).
export default async function handler(req, res) {
  try {
    const r = await fetch("https://3-64-64-72.sslip.io/t/uvfwd7/state", { headers: { accept: "application/json" } });
    const data = await r.json();
    res.setHeader("cache-control", "no-store");
    res.status(200).json({
      phase: data.phase, server_time: data.server_time, incidents: data.incidents,
      messages: data.messages, responses: data.responses, uploads: data.uploads,
      v1_locked: data.v1_locked, slots_visible: data.slots_visible,
    });
  } catch (e) {
    res.status(502).json({ error: String(e) });
  }
}
