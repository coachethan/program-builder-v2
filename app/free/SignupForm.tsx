"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

export default function SignupForm() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState(""); // hidden trap field: real people leave it empty
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy) return;
    const n = name.trim();
    const m = email.trim();
    if (!n) return setError("Please enter your first name.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(m)) return setError("Please enter a valid email address.");
    setError("");
    setBusy(true);
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: n, email: m, website }),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        setError(data.error || "Something went wrong. Please try again in a minute.");
        setBusy(false);
        return;
      }
      router.push("/free/thanks");
    } catch {
      setError("Could not connect. Check your internet and try again.");
      setBusy(false);
    }
  }

  return (
    <form onSubmit={onSubmit} noValidate>
      <label htmlFor="fn">FIRST NAME</label>
      <input
        id="fn"
        name="name"
        type="text"
        autoComplete="given-name"
        placeholder="Your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        maxLength={60}
      />
      <label htmlFor="em">EMAIL</label>
      <input
        id="em"
        name="email"
        type="email"
        autoComplete="email"
        inputMode="email"
        placeholder="name@email.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        maxLength={120}
      />
      <input
        className="hp"
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        value={website}
        onChange={(e) => setWebsite(e.target.value)}
      />
      {error && (
        <p className="err" role="alert">
          {error}
        </p>
      )}
      <button className="btn" type="submit" disabled={busy}>
        {busy ? "Sending..." : "Send me the builder"}
      </button>
      <p className="fine">No spam. Unsubscribe anytime.</p>
    </form>
  );
}
