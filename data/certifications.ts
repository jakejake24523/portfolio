// ✏️ Newest first. Add `url` with a Credly or verification link to show a "Verify" button.

export type Certification = {
  title: string;
  issuer: string;
  date: string;
  topics: string[];
  url?: string;
};

export const certifications: Certification[] = [
  {
    title: "Junior Analyst Career Path Certificate",
    issuer: "Cisco",
    date: "May 2026",
    topics: ["Cybersecurity fundamentals", "Risk assessment", "Security threats", "Vulnerability management", "Analyst responsibilities"],
  },
  {
    title: "Networking Addressing and Basic Troubleshooting",
    issuer: "Cisco",
    date: "December 2025",
    topics: ["IPv4/IPv6 addressing", "Subnetting", "Network connectivity", "Troubleshooting techniques", "Network configuration"],
  },
  {
    title: "Networking Basics",
    issuer: "Cisco",
    date: "December 2025",
    topics: ["Networking fundamentals", "Network protocols", "IP addressing", "Network devices", "Basic network security"],
  },
  {
    title: "Networking Devices and Initial Configuration",
    issuer: "Cisco",
    date: "October 2025",
    topics: ["Router and switch fundamentals", "Device configuration", "CLI commands", "Basic network setup", "Device connectivity"],
  },
];
