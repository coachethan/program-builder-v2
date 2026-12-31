import { NextResponse } from "next/server";

// Receives the sign-up form and adds the person to your MailerLite group.
// MailerLite's automation then sends the "program builder" email.
// Needs two Vercel environment variables: MAILERLITE_API_KEY and MAILERLITE_GROUP_ID.
export const runtime = "nodejs";

export async function POST(req: Request) {
  let body: { name?: unknown; email?: unknown; website?: unknown };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Hidden trap field: bots fill it in, people do not. Pretend it worked.
  if (typeof body.website === "string" && body.website.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  const name = typeof body.name === "string" ? body.name.trim().slice(0, 60) : "";
  const email = typeof body.email === "string" ? body.email.trim().toLowerCase().slice(0, 120) : "";
  if (!name) return NextResponse.json({ error: "Please enter your first name." }, { status: 400 });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  }

  const key = process.env.MAILERLITE_API_KEY;
  const group = process.env.MAILERLITE_GROUP_ID;
  if (!key || !group) {
    console.error("subscribe: MAILERLITE_API_KEY or MAILERLITE_GROUP_ID is missing");
    return NextResponse.json({ error: "Sign-up is not available right now. Please try again later." }, { status: 500 });
  }

  try {
    const res = await fetch("https://connect.mailerlite.com/api/subscribers", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({ email, fields: { name }, groups: [group] }),
    });
    if (res.ok) return NextResponse.json({ ok: true });
    const detail = await res.text().catch(() => "");
    console.error("subscribe: MailerLite replied", res.status, detail.slice(0, 300));
    if (res.status === 422) {
      return NextResponse.json({ error: "That email address was not accepted. Please check it and try again." }, { status: 422 });
    }
    return NextResponse.json({ error: "Something went wrong. Please try again in a minute." }, { status: 502 });
  } catch (err) {
    console.error("subscribe: request failed", err);
    return NextResponse.json({ error: "Something went wrong. Please try again in a minute." }, { status: 502 });
  }
}
