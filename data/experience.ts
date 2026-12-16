// ✏️ Newest first. `type` picks the timeline icon.

export type Experience = {
  period: string;
  title: string;
  org: string;
  type: "education" | "work" | "research" | "activity";
  description: string;
};

export const experience: Experience[] = [
  {
    period: "Aug 2023 — Present",
    title: "Bachelor of Science in Computer Science",
    org: "Our Lady of Fatima University",
    type: "education",
    description:
      "Studying programming, databases, and computer systems, with a growing focus on web development and networking.",
  },
  {
    period: "Jun 2022 — Jul 2023",
    title: "Senior High School — STEM Strand",
    org: "Commonwealth High School",
    type: "education",
    description: "Science, Technology, Engineering, and Mathematics track.",
  },
  {
    period: "Aug 2016 — 2017",
    title: "Boy Scout",
    org: "Extracurricular activity",
    type: "activity",
    description:
      "Developed teamwork, leadership, and problem-solving skills through outdoor activities and community service.",
  },
];
