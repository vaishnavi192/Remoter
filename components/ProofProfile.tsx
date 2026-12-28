"use client";

import { useState, type FormEvent } from "react";

export default function ProofProfile() {
  const [msg, setMsg] = useState("");
  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget).entries());
    localStorage.setItem("remoter-proof-profile-draft", JSON.stringify(data));
    setMsg("Draft proof profile saved on this device.");
  }
  return (
    <section className="section" id="profile" aria-labelledby="profile-title">
      <p className="eyebrow">Proof Profile</p>
      <h2 id="profile-title">One profile. All your proof.</h2>
      <div className="profile-layout">
        <article className="profile-card">
          <div className="profile-head">
            <div className="avatar" aria-hidden="true">V</div>
            <div><h3>Vaishnavi</h3><p>Developer Advocate</p></div>
            <span className="badge">Proof verified</span>
          </div>
          <p className="profile-bio">Open source contributor, tech creator and community builder.</p>
          <div className="tags"><span>DevRel</span><span>Content</span><span>Community</span><span>Open Source</span></div>
          <ul className="proof-list">
            <li><strong>Content proof</strong><span>3M views hit, 100K+ multiple times</span></li>
            <li><strong>Audience proof</strong><span>30K+ audience across channels</span></li>
            <li><strong>Channel proof</strong><span>Channels handled up to 953K subscribers</span></li>
            <li><strong>Domain proof</strong><span>Finance, tech and startup niche</span></li>
          </ul>
        </article>
        <form className="builder-card" onSubmit={onSubmit}>
          <h3>Start your proof profile</h3>
          <label>Your name<input name="name" required placeholder="Your name" /></label>
          <label>Target role<select name="role"><option>Developer Advocate</option><option>Community Manager</option><option>Content Lead</option><option>Growth Marketer</option><option>Product Specialist</option><option>Support Specialist</option></select></label>
          <label>Strongest proof link<input name="proof" type="url" placeholder="GitHub, YouTube, blog, talk or project link" /></label>
          <label>One-line proof<textarea name="summary" rows={3} placeholder="Example: Built a community of 1,000 developers through hackathons" /></label>
          <button className="btn" type="submit">Save Draft Profile</button>
          <p className="form-msg" role="status">{msg}</p>
        </form>
      </div>
    </section>
  );
}
