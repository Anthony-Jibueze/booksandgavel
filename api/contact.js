export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).end();
  const { name, email, topic, text } = req.body || {};
  if (!name || !email || !text) return res.status(400).json({ error: "Missing fields" });
  if (!process.env.RESEND_KEY) return res.status(500).json({ error: "Email not configured" });

  const r = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      "Authorization": "Bearer " + process.env.RESEND_KEY,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      from: "Books & Gavel <noreply@booksandgavel.com>",
      to: ["mail@booksandgavel.com"],
      reply_to: email,
      subject: `New message: ${topic || "General"} – from ${name}`,
      html: `<p><strong>Name:</strong> ${name}</p><p><strong>Email:</strong> ${email}</p><p><strong>Topic:</strong> ${topic || "—"}</p><hr><p>${text.replace(/\n/g, "<br>")}</p>`
    })
  });

  if (!r.ok) {
    const err = await r.text();
    console.error("Resend error:", err);
    return res.status(500).json({ error: "Email failed" });
  }
  res.status(200).json({ ok: true });
}
