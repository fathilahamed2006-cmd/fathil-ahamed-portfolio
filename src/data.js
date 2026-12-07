// Single source of truth. Only add facts you can verify.
export const profile = {
  name: "Fathil Ahamed",
  email: "fathilahamed2006@gmail.com",
  phone: "+91 9944728388",
  whatsapp: "https://wa.me/919944728388",
  location: "Coimbatore, Tamil Nadu, India",
  cv: "/Fathil_Ahamed_CV.pdf", // put your PDF in /public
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
  { slug: "dineslot", title: "DineSlot", tag: "Every Table Has a Story.",
    subtitle: "Premium Restaurant Website & 3D Reservation Experience",
    description: "A premium restaurant website experience with immersive 3D storytelling, interactive table selection, and a reservation demonstration.",
    details: "DineSlot is a premium restaurant website experience featuring an immersive 3D environment, interactive table selection, and a functional restaurant reservation demonstration. It combines cinematic storytelling, elegant hospitality-inspired design, and interactive booking workflows.",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Three.js", "React Three Fiber", "Drei", "GSAP"],
    features: ["Cinematic restaurant website experience", "Immersive 3D dining environment and interactive table selection", "Restaurant menu and signature dishes", "Reservation form with simulated confirmation experience", "Demonstration admin dashboard", "Responsive layouts and animations"],
    live: "https://dineslot.vercel.app/", github: "https://github.com/fathilahamed2006-cmd/dineslot", image: null },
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
