import JobsSection from "@/components/JobsSection";
import ProofProfile from "@/components/ProofProfile";
import WaitlistForm from "@/components/WaitlistForm";

export default function Home() {
  return (
    <main id="top">
      <section className="hero">
        <p className="eyebrow">Hiring after AI. Proof over resume.</p>
        <h1>Soft skills.<br /><span>Real proof.</span><br />Remote careers.</h1>
        <p className="hero-sub">Remote tech roles beyond coding: DevRel, community, content, growth, product and support. Build one proof profile from your open source, content, talks, writing and community work.</p>
        <div className="hero-actions">
          <a className="btn btn-large" href="#waitlist">Build Your Proof Profile</a>
          <a className="btn btn-ghost btn-large" href="#roles">Explore Roles</a>
        </div>
        <div className="hero-stats" aria-label="Remoter focus areas">
          <div><strong>6</strong><span>role families</span></div>
          <div><strong>1</strong><span>proof profile</span></div>
          <div><strong>100%</strong><span>remote-first</span></div>
        </div>
      </section>

      <section className="section" aria-labelledby="why-title">
        <p className="eyebrow">Why Remoter</p>
        <h2 id="why-title">AI changed hiring.<br />Your proof should speak.</h2>
        <div className="grid grid-3">
          <article className="card"><h3>Resumes are weak signal</h3><p>Anyone can write keywords. Real work is harder to fake: shipped projects, public writing, videos, talks and community trust.</p></article>
          <article className="card"><h3>Soft skills, made visible</h3><p>Communication, storytelling, leadership and consistency shown through evidence, not claims in a bullet list.</p></article>
          <article className="card"><h3>Open-source layer</h3><p>A free place to showcase contributions and build proof in public, especially when you are starting out.</p></article>
        </div>
      </section>

      <JobsSection />
      <ProofProfile />

      <section className="section" id="how" aria-labelledby="how-title">
        <p className="eyebrow">How it works</p>
        <h2 id="how-title">From scattered proof to shortlist</h2>
        <ol className="steps">
          <li><span>01</span><h3>Build proof profile</h3><p>Add open source, projects, content, talks, writing and community work in one place.</p></li>
          <li><span>02</span><h3>Pick remote roles</h3><p>Apply to curated soft-skill tech roles that match your proof, not just your degree.</p></li>
          <li><span>03</span><h3>Get shortlisted by proof</h3><p>Companies review evidence of communication, ownership and consistency before interviews.</p></li>
        </ol>
      </section>

      <section className="section company-section" id="companies" aria-labelledby="companies-title">
        <div>
          <p className="eyebrow">For companies</p>
          <h2 id="companies-title">Hire humans AI cannot replace.</h2>
          <p>Find remote DevRel, community, content, growth, product and support talent with public proof of work. Less resume spam. Better shortlists.</p>
        </div>
        <a className="btn btn-large" href="#waitlist">Hire With Remoter</a>
      </section>

      <WaitlistForm />
    </main>
  );
}
