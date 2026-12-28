"use client";

import { useState } from "react";
import { categories, jobs, type JobCategory } from "@/lib/jobs";

export default function JobsSection() {
  const [filter, setFilter] = useState<"All" | JobCategory>("All");
  const visible = jobs.filter((job) => filter === "All" || job.category === filter);
  return (
    <section className="section" id="roles" aria-labelledby="roles-title">
      <p className="eyebrow">Remote roles</p>
      <h2 id="roles-title">Tech careers beyond coding</h2>
      <div className="filters" role="group" aria-label="Filter roles">
        {categories.map((category) => (
          <button key={category} className={filter === category ? "filter active" : "filter"} onClick={() => setFilter(category)}>{category}</button>
        ))}
      </div>
      <div className="job-list">
        {visible.map((job) => (
          <article className="job" key={job.title}>
            <div><h3>{job.title}</h3><p>{job.company} — {job.type}</p><small>{job.tags}</small><p>Proof needed: {job.proof}</p></div>
            <a className="btn" href="#waitlist">Apply With Proof</a>
          </article>
        ))}
      </div>
      <p className="note">Sample roles for the starting website. Real listings will be curated manually first.</p>
    </section>
  );
}
