// ✏️ Your personal details. The website AND the "Ask Orbit" chatbot both read from here.

export const profile = {
  name: "Jake Edles Geronimo",
  initials: "JG",
  // Shown by the typewriter in the hero
  roles: ["Computer Science Student", "Aspiring Web Developer", "Networking & Cybersecurity Learner"],
  tagline:
    "Computer Science student at Our Lady of Fatima University, building skills in programming, databases, networking, and web development.",
  bio: [
    "I'm Jake, a Computer Science student at Our Lady of Fatima University. I enjoy programming and have worked with Python, Java, JavaScript, C#, C++, C, and SQL/MySQL.",
    "Outside of class I've earned four Cisco certifications covering networking fundamentals, device configuration, IP addressing and troubleshooting, and cybersecurity. I'm especially interested in game development, web development, advanced programming languages, and databases.",
  ],
  location: "Quezon City, Philippines",
  // Your live website address (used for link previews)
  siteUrl: "https://jake-geronimo.vercel.app",
  email: "geronimojake2003@gmail.com",
  phone: "09940623934", // set to "" to hide it from the site and chatbot
  availability: "Open to internships and entry-level opportunities in software, web development, and IT.",
  // Short badge in the hero. Set to "" to hide it.
  status: "Open to internships",
  avatar: "/avatar.png",
  resume: "/resume.pdf",
  // Web3Forms access key: the contact form sends messages to your email through it.
  // It is meant to be public. Set to "" to fall back to opening the visitor's email app.
  contactFormKey: "e433701b-06f8-47b7-b3ac-4755d4a73988",
  socials: {
    github: "https://github.com/jakejake24523",
    linkedin: "https://www.linkedin.com/in/jake-geronimo-51b42240a/",
    facebook: "https://www.facebook.com/jake.geronimo.796/",
  },
  stats: [
    { label: "Cisco certifications", value: "4" },
    { label: "Programming languages", value: "7" },
    { label: "Started BS Computer Science", value: "2023" },
  ],
};

export type Profile = typeof profile;
