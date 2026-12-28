"use client";

import { useState, type FormEvent } from "react";

export default function WaitlistForm() {
  const [msg, setMsg] = useState("");
  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    const existing = JSON.parse(localStorage.getItem("remoter-waitlist") || "[]") as unknown[];
    existing.push({ ...data, joinedAt: new Date().toISOString() });
    localStorage.setItem("remoter-waitlist", JSON.stringify(existing));
    setMsg("You are on the waitlist. Proof over resume.");
    form.reset();
  }
  return (
    <section className="section waitlist" id="waitlist" aria-labelledby="waitlist-title">
      <p className="eyebrow">Early access</p>
      <h2 id="waitlist-title">Join the Remoter waitlist</h2>
      <form className="wait-form" onSubmit={onSubmit}>
        <input name="name" required placeholder="Name" aria-label="Name" />
        <input name="email" required type="email" placeholder="Email" aria-label="Email" />
        <select name="type" aria-label="I am a"><option>Candidate</option><option>Company</option></select>
        <button className="btn" type="submit">Join Waitlist</button>
      </form>
      <p className="form-msg" role="status">{msg}</p>
    </section>
  );
}
