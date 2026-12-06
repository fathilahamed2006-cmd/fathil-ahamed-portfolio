// Single source of truth. Only add facts you can verify.
export const profile = {
  name: "Fathil Ahamed",
  email: "fathilahamed2006@gmail.com",
  phone: "+91 9944728388",
  whatsapp: "https://wa.me/919944728388",
  location: "Coimbatore, Tamil Nadu, India",
  cv: `${import.meta.env.BASE_URL}Fathil_Ahamed_Resume.pdf`,
  links: {
    GitHub: "https://github.com/fathilahamed2006-cmd",
    LinkedIn: "https://linkedin.com/in/fathilahamed",
    Instagram: "https://www.instagram.com/fathil_ad_06/",
  },
  calligraphy: "https://www.instagram.com/fath.calligraphy",
};
export const skills = {
  Programming: ["C", "Java", "Python", "JavaScript", "PHP"],
  "Web Development": ["HTML", "CSS", "JavaScript", "AngularJS", "WordPress"],
  "Backend & Database": ["MySQL", "Firebase"],
  Design: ["Figma", "Canva", "Adobe Photoshop", "Adobe Illustrator", "Blender"],
  "Development Tools": ["Git", "GitHub", "Visual Studio Code"],
  "Other Skills": ["Full Stack Development", "Software Development", "UI/UX Design", "Responsive Web Design", "Frontend Development", "Backend Development"],
};
// stack / features / github: fill only when confirmed. Empty arrays are hidden in the UI.
export const projects = [
  { slug: "renting-out", title: "Renting Out", tag: "Workspace marketplace",
    description: "A workspace rental marketplace connecting workspace providers and receivers for flexible workspace rentals.",
    stack: [], features: ["Connects workspace providers with receivers", "Built for flexible workspace rentals"], live: null, github: null, image: null },
  { slug: "multilingual-learning-chatbot", title: "Multilingual Learning Chatbot", tag: "Learning assistant",
    description: "A multilingual chatbot designed to support learning across different languages.",
    stack: [], features: ["Supports learning across different languages"], live: null, github: null, image: null },
  { slug: "executive-3d-portfolio", title: "Executive 3D Portfolio", tag: "Interactive 3D",
    description: "A premium interactive 3D portfolio featuring a virtual office environment and interactive navigation.",
    stack: [], features: ["Virtual office environment", "Interactive navigation"], live: "https://executive-3d-portfolio.vercel.app/", github: null, image: null },
];
export const timeline = [
  { when: "Completed", title: "Software Development Intern", org: "Cognifyz Technologies", note: "Online internship" },
  { when: "Certification", title: "Python Foundation", org: "Infosys Springboard" },
  { when: "2026", title: "National Financial Literacy Quiz", org: "NISM" },
  { when: "2026", title: "NextGen Hackathon — Hack Hive", org: "Hackathon" },
];
// Drop files in /public/gallery and set src: "/gallery/name.jpg", alt: "…"
export const gallery = [
  { title: "Wedding invitation card design", src: null, alt: "", span: "wide" },
  { title: "Arabic calligraphy", src: null, alt: "", span: "tall" },
  { title: "Nikkah gifts", src: null, alt: "", span: "" },
];
