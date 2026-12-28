export type JobCategory = "DevRel" | "Community" | "Content" | "Growth" | "Product" | "Support";

export interface Job { title: string; company: string; type: string; category: JobCategory; tags: string; proof: string; }

export const categories: Array<"All" | JobCategory> = ["All", "DevRel", "Community", "Content", "Growth", "Product", "Support"];

export const jobs: Job[] = [
  { title: "Developer Advocate", company: "AI DevTools Startup", type: "Remote · Full-time", category: "DevRel", tags: "DevRel · Content · Community", proof: "Tutorials, talks, open-source proof" },
  { title: "Community Manager", company: "Open Source SaaS", type: "Remote · Contract", category: "Community", tags: "Community · Events · Writing", proof: "Community growth, events, member stories" },
  { title: "Growth Content Lead", company: "Fintech Startup", type: "Remote · Full-time", category: "Growth", tags: "Growth · Storytelling · Social", proof: "Viral content, audience growth, campaigns" },
  { title: "Content Creator, Tech", company: "SaaS Platform", type: "Remote · Contract", category: "Content", tags: "Video · Scripts · Product Stories", proof: "Published videos and view proof" },
  { title: "Product Specialist", company: "Developer Platform", type: "Remote · Full-time", category: "Product", tags: "Product · Demos · User Feedback", proof: "Product demos, docs, user interviews" },
  { title: "Product Support Specialist", company: "SaaS Platform", type: "Remote · Full-time", category: "Support", tags: "Support · Communication · Product", proof: "Clear writing, problem solving, empathy" }
];
