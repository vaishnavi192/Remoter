const jobs = [
  {
    title: "Developer Advocate",
    company: "AI DevTools Startup",
    type: "Remote · Full-time",
    category: "DevRel",
    tags: "DevRel · Content · Community",
    proof: "Tutorials, talks, open-source proof"
  },
  {
    title: "Community Manager",
    company: "Open Source SaaS",
    type: "Remote · Contract",
    category: "Community",
    tags: "Community · Events · Writing",
    proof: "Community growth, events, member stories"
  },
  {
    title: "Growth Content Lead",
    company: "Fintech Startup",
    type: "Remote · Full-time",
    category: "Growth",
    tags: "Growth · Storytelling · Social",
    proof: "Viral content, audience growth, campaigns"
  },
  {
    title: "Content Creator, Tech",
    company: "SaaS Platform",
    type: "Remote · Contract",
    category: "Content",
    tags: "Video · Scripts · Product Stories",
    proof: "Published videos and view proof"
  },
  {
    title: "Product Specialist",
    company: "Developer Platform",
    type: "Remote · Full-time",
    category: "Product",
    tags: "Product · Demos · User Feedback",
    proof: "Product demos, docs, user interviews"
  },
  {
    title: "Product Support Specialist",
    company: "SaaS Platform",
    type: "Remote · Full-time",
    category: "Support",
    tags: "Support · Communication · Product",
    proof: "Clear writing, problem solving, empathy"
  }
];

const jobList = document.getElementById("jobList");
const filterButtons = document.querySelectorAll(".filter");

function renderJobs(filter = "All") {
  const visibleJobs = jobs.filter((job) => filter === "All" || job.category === filter);

  jobList.innerHTML = visibleJobs.map((job) => `
    <article class="job">
      <div>
        <h3>${job.title}</h3>
        <p>${job.company} — ${job.type}</p>
        <small>${job.tags}</small>
        <p>Proof needed: ${job.proof}</p>
      </div>
      <a class="btn" href="#waitlist">Apply With Proof</a>
    </article>
  `).join("");
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    renderJobs(button.dataset.filter);
  });
});

renderJobs();

document.getElementById("profileForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(event.target).entries());
  localStorage.setItem("remoter-proof-profile-draft", JSON.stringify(data));
  document.getElementById("profileMsg").textContent = "Draft proof profile saved on this device.";
});

document.getElementById("waitForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(event.target).entries());
  const existing = JSON.parse(localStorage.getItem("remoter-waitlist") || "[]");
  existing.push({ ...data, joinedAt: new Date().toISOString() });
  localStorage.setItem("remoter-waitlist", JSON.stringify(existing));
  document.getElementById("msg").textContent = "You are on the waitlist. Proof over resume.";
  event.target.reset();
});
