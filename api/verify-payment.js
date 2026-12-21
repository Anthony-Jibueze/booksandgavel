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
    return res.status(400).json({ error: "Payment not verified", detail: json.message });
  }

  res.status(200).json({ ok: true, amount: json.data.amount, reference });
}
