const SUPABASE_URL = process.env.SUPABASE_URL;
const SERVICE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;

async function updateOrder(reference, fields) {
  if (!SUPABASE_URL || !SERVICE_KEY) return;
  try {
    await fetch(`${SUPABASE_URL}/rest/v1/orders?reference=eq.${encodeURIComponent(reference)}`, {
      method: "PATCH",
      headers: {
        "apikey": SERVICE_KEY,
        "Authorization": "Bearer " + SERVICE_KEY,
        "Content-Type": "application/json",
        "Prefer": "return=minimal"
      },
      body: JSON.stringify({ ...fields, updated_at: new Date().toISOString() })
    });
  } catch (e) {
    console.error("Failed to update order:", e);
  }
}

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).end();
  const { reference, cart, addr, phone, userId } = req.body || {};
  if (!reference) return res.status(400).json({ error: "Missing reference" });
  if (!process.env.PAYSTACK_SECRET_KEY) return res.status(500).json({ error: "Payment not configured" });

  const r = await fetch(`https://api.paystack.co/transaction/verify/${encodeURIComponent(reference)}`, {
    headers: { Authorization: "Bearer " + process.env.PAYSTACK_SECRET_KEY }
  });
  const json = await r.json();

  if (!json.status || json.data?.status !== "success") {
    console.error("Paystack verify failed:", json.message);
    await updateOrder(reference, { status: "failed", failure_reason: json.message || "Verification failed" });
    return res.status(400).json({ error: "Payment not verified", detail: json.message });
  }

  await updateOrder(reference, { status: "paid", amount_kobo: json.data.amount });

  res.status(200).json({ ok: true, amount: json.data.amount, reference });
}
