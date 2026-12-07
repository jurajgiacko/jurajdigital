// Dopyt z formulara posle na CONTACT_WEBHOOK_URL (nastavuje sa vo Verceli, nie v repe).
// Bez nastavenej adresy: lokalne sa dopyt len vypise do konzoly, na produkcii formular vrati chybu.
export async function POST(request: Request) {
  const data = await request.json().catch(() => null);

  if (!data || typeof data !== "object") {
    return Response.json({ ok: false }, { status: 400 });
  }

  // Pasca na roboty: vyplnene skryte pole
  if (data.website) {
    return Response.json({ ok: true });
  }

  const text = (value: unknown, max: number) =>
    typeof value === "string" ? value.trim().slice(0, max) : "";

  const inquiry = {
    name: text(data.name, 200),
    company: text(data.company, 200),
    email: text(data.email, 200),
    team: text(data.team, 50),
    interest: text(data.interest, 50),
    message: text(data.message, 5000),
  };

  if (!inquiry.name || !inquiry.email.includes("@") || !inquiry.message) {
    return Response.json({ ok: false }, { status: 400 });
  }

  const url = process.env.CONTACT_WEBHOOK_URL;

  if (!url) {
    if (process.env.NODE_ENV !== "production") {
      console.log("[contact] CONTACT_WEBHOOK_URL nie je nastavena, dopyt:", inquiry);
      return Response.json({ ok: true });
    }
    return Response.json({ ok: false }, { status: 503 });
  }

  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ source: "juraj.digital", ...inquiry }),
  }).catch(() => null);

  return res?.ok
    ? Response.json({ ok: true })
    : Response.json({ ok: false }, { status: 502 });
}
