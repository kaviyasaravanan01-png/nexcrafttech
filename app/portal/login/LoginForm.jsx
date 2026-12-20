"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/browser";

function safeNext(value) {
  return /^\/portal(\/|$)/.test(value) && !value.startsWith("//") ? value : "/portal";
}

export default function LoginForm({ next }) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function onSubmit(e) {
    e.preventDefault();
    setBusy(true);
    setError("");
    const supabase = createClient();
    const { error: err } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
    if (err) {
      // Same message for wrong email and wrong password: do not reveal which accounts exist.
      setError("Incorrect email or password.");
      setBusy(false);
      return;
    }
    router.replace(safeNext(next));
    router.refresh();
  }

  return (
    <form onSubmit={onSubmit} style={{ display: "grid", gap: "0.9rem" }}>
      <div className="tc-field">
        <label className="tc-label" htmlFor="email">Email</label>
        <input id="email" className="tc-input" type="email" autoComplete="username" required value={email} onChange={(e) => setEmail(e.target.value)} />
      </div>
      <div className="tc-field">
        <label className="tc-label" htmlFor="password">Password</label>
        <input id="password" className="tc-input" type="password" autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} />
      </div>
      {error && <p className="tc-error" role="alert">{error}</p>}
      <button className="tc-btn tc-btn-primary" type="submit" disabled={busy}>{busy ? "Signing in…" : "Sign in"}</button>
    </form>
  );
}
