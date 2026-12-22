// Single source of truth. Only add facts you can verify.
export const profile = {
  name: "Fathil Ahamed",
  email: "fathilahamed2006@gmail.com",
  phone: "+91 9944728388",
  whatsapp: "https://wa.me/919944728388",
  location: "Coimbatore, Tamil Nadu, India",
  cv: "/Fathil_Ahamed_Resume.pdf",
  links: {
    GitHub: "https://github.com/fathilahamed2006-cmd",
    LinkedIn: "https://linkedin.com/in/fathil-ahamed",
    Instagram: "https://www.instagram.com/fathil_ad_06/",
  },
  calligraphy: "https://www.instagram.com/fath.calligraphy",
};

export const skills = {
  "Frontend Development": [
    "HTML",
    "CSS",
    "JavaScript",
    "TypeScript",
    "React",
    "Next.js",
    "Tailwind CSS",
    "AngularJS",
    "Three.js",
    "GSAP",
    "WordPress",
  ],
  "Backend Development": ["PHP", "Node.js", "Next.js API Routes"],
  "Database & Cloud": ["MySQL", "Firebase", "Cloud Firestore", "Vercel"],
  "Programming Languages": [
    "C",
    "Java",
    "Python",
    "JavaScript",
    "TypeScript",
    "PHP",
  ],
  "UI/UX & Creative Design": [
    "Figma",
    "Canva",
    "Adobe Photoshop",
    "Adobe Illustrator",
    "Blender",
  ],
  "Development Tools": [
    "Git",
    "GitHub",
    "Visual Studio Code",
    "Vite",
    "Capacitor",
    "npm",
    "pnpm",
  ],
};

// Projects in exact required display order.
export const projects = [
  {
    slug: "football-verse",
    title: "FOOTBALL VERSE",
    featured: true,
    tag: "E-commerce Website / Frontend Development",
    subtitle: "Immersive Football Jersey Storefront & Admin Console",
    description:
      "An immersive football jersey e-commerce experience designed to showcase football collections through a premium, responsive shopping interface. Features curated jersey collections, interactive product browsing, smooth animations and a dedicated admin dashboard interface.",
    details:
      "FOOTBALL VERSE is a football jersey e-commerce storefront and operations showcase. Built around curated club, national team, and heritage retro kits, it pairs an atmospheric campaign hero and multi-filter jersey catalog with interactive size-based product browsing, a slide-over shopping bag, and a dedicated admin console for analytics, inventory, and order tracking.",
    problem:
      "Standard sports apparel templates often crowd product grids with cluttered filters and static product cards, making it harder for supporters to explore club, national, and retro editions cohesively.",
    solution:
      "Designed a structured editorial storefront with a campaign hero carousel, quick team navigation, multi-attribute filtering (category, jersey version, kit edition), size-tiered pricing on product pages, and an integrated admin console preview.",
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "JavaScript"],
    features: [
      "Curated club, national team, and heritage retro jersey collections (40+ kits)",
      "Interactive product browsing with category/edition filters, size pricing, and wishlist",
      "Animated splash entrance, campaign hero carousel, and slide-over shopping bag",
      "Dedicated admin console with revenue analytics, inventory, and order tracking",
      "Responsive storefront and dashboard layouts across desktop, tablet, and mobile",
    ],
    contributions: [
      "Architected the storefront routes, context-driven cart/wishlist state, and 40-kit catalog data model in TypeScript",
      "Built the interactive filterable shop grid, size-aware product detail view, and slide-over cart drawer",
      "Implemented the dedicated /admin operations console with sales performance charts and order tables",
    ],
    live: "https://football-verse-gamma.vercel.app/",
    liveLabel: "Live Preview",
    github: "https://github.com/fathilahamed2006-cmd/FOOTBALL-VERSE",
    githubLabel: "GitHub Repository",
    image: "/projects/football-verse/home.png",
    previewType: "browser",
    screenshots: [
      {
        id: "home",
        label: "Home",
        path: "/",
        src: "/projects/football-verse/home.png",
        alt: "FOOTBALL VERSE homepage featuring campaign hero slider and club collections",
      },
      {
        id: "collection",
        label: "Collection",
        path: "/shop",
        src: "/projects/football-verse/collection.png",
        alt: "FOOTBALL VERSE jersey collection page with filters and product grid",
      },
      {
        id: "product",
        label: "Product",
        path: "/product/real-madrid-2025-26-home",
        src: "/projects/football-verse/product.png",
        alt: "FOOTBALL VERSE product browsing interface with size selector and pricing",
      },
      {
        id: "admin",
        label: "Admin",
        path: "/admin",
        src: "/projects/football-verse/admin.png",
        alt: "FOOTBALL VERSE admin dashboard overview with analytics and order table",
      },
    ],
  },
  {
    slug: "dineslot",
    title: "DineSlot",
    tag: "Every Table Has a Story.",
    subtitle: "Premium Restaurant Website & 3D Reservation Experience",
    description:
      "A premium restaurant website experience with immersive 3D storytelling, interactive table selection, and a reservation demonstration.",
    details:
      "DineSlot is a hospitality-focused restaurant web application combining an interactive 3D dining room built with Three.js and React Three Fiber, real-time table selection synchronized with a guided booking flow, a seasonal menu showcase, and an owner-facing admin demonstration dashboard.",
    problem:
      "Typical restaurant booking widgets feel disconnected from the venue's ambiance and force guests to pick times without understanding seating zones or table layout.",
    solution:
      "Created an interactive 3D dining room paired with an accessible 2D floor-plan toggle where guests inspect table capacity, seating zones, and availability in real time before confirming a reservation.",
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Three.js",
      "React Three Fiber",
      "Drei",
      "GSAP",
    ],
    features: [
      "Cinematic restaurant website experience with 3D dining room backdrop",
      "Interactive 3D table selection synchronized with an accessible 2D floor plan",
      "Curated seasonal menu showcase and signature dishes",
      "Guided reservation workflow with overlap validation and confirmation references",
      "Demonstration admin dashboard for bookings, menu, and table inventory",
    ],
    contributions: [
      "Built the Next.js App Router storefront, reservation logic, and API route handlers",
      "Created the interactive 3D restaurant stage in React Three Fiber and Drei with 2D fallback mode",
      "Implemented the synchronized table selector, guided reservation form, and /admin demonstration portal",
    ],
    live: "https://dineslot.vercel.app/",
    github: "https://github.com/fathilahamed2006-cmd/dineslot",
    image: "/projects/dineslot/home.png",
    previewType: "browser",
    screenshots: [
      {
        id: "home",
        label: "Home",
        path: "/",
        src: "/projects/dineslot/home.png",
        alt: "DineSlot homepage with 3D restaurant dining room hero",
      },
      {
        id: "tables",
        label: "3D Tables",
        path: "/#tables",
        src: "/projects/dineslot/tables.png",
        alt: "DineSlot real-time 3D interactive table selector",
      },
      {
        id: "reserve",
        label: "Reserve",
        path: "/#reserve",
        src: "/projects/dineslot/reserve.png",
        alt: "DineSlot guided restaurant reservation experience",
      },
      {
        id: "menu",
        label: "Menu",
        path: "/#menu",
        src: "/projects/dineslot/menu.png",
        alt: "DineSlot curated evening menu section",
      },
      {
        id: "admin",
        label: "Admin",
        path: "/admin",
        src: "/projects/dineslot/admin.png",
        alt: "DineSlot demonstration hospitality admin dashboard",
      },
      {
        id: "mobile",
        label: "Mobile",
        path: "/",
        device: "mobile",
        src: "/projects/dineslot/mobile.png",
        alt: "DineSlot responsive mobile homepage interface",
      },
    ],
  },
  {
    slug: "executive-3d-portfolio",
    title: "Executive 3D Portfolio",
    tag: "Interactive 3D",
    subtitle: "Virtual Executive Office & Interactive WebGL Showcase",
    description:
      "A premium interactive 3D portfolio featuring a virtual office environment and interactive navigation.",
    details:
      "Executive 3D Portfolio presents skills, projects, experience, and contact workflows inside an interactive virtual executive office rendered in Three.js, complete with camera transitions, clickable room hotspots, dedicated 3D exhibition rooms, and a 2D accessibility fallback.",
    problem:
      "Presenting a developer's background purely as static text lists rarely demonstrates spatial UI engineering, 3D rendering craft, or motion choreography.",
    solution:
      "Built a WebGL virtual executive office with smooth GSAP camera rigs, keyboard-accessible overlay panels, and an optional 3D/2D mode toggle so every device and preference stays responsive.",
    stack: [
      "React",
      "TypeScript",
      "Three.js",
      "React Three Fiber",
      "Drei",
      "GSAP",
      "Vite",
    ],
    features: [
      "Virtual executive office environment with custom 3D furniture and lighting",
      "Interactive room hotspots and hash-routed content panels",
      "Dedicated 3D project exhibition rooms with camera navigation",
      "3D/2D mode toggle and responsive layouts across desktop and mobile",
    ],
    contributions: [
      "Modeled and composed the virtual office scene, lighting, and procedural textures in React Three Fiber",
      "Implemented GSAP intro choreography, camera transitions, and slide-over content panels",
      "Added responsive media queries and a seamless 2D fallback mode for low-power or reduced-motion devices",
    ],
    live: "https://executive-3d-portfolio.vercel.app/",
    github: "https://github.com/fathilahamed2006-cmd/executive-3d-portfolio",
    image: "/projects/executive-3d-portfolio/office.png",
    previewType: "browser",
    screenshots: [
      {
        id: "office",
        label: "3D Office",
        path: "/",
        src: "/projects/executive-3d-portfolio/office.png",
        alt: "Executive 3D Portfolio virtual office hero scene",
      },
      {
        id: "projects",
        label: "Projects",
        path: "/#/projects",
        src: "/projects/executive-3d-portfolio/projects.png",
        alt: "Executive 3D Portfolio interactive projects panel",
      },
      {
        id: "skills",
        label: "Skills",
        path: "/#/skills",
        src: "/projects/executive-3d-portfolio/skills.png",
        alt: "Executive 3D Portfolio interactive skills panel",
      },
      {
        id: "mobile",
        label: "Mobile",
        path: "/",
        device: "mobile",
        src: "/projects/executive-3d-portfolio/mobile.png",
        alt: "Executive 3D Portfolio responsive mobile 3D scene",
      },
    ],
  },
  {
    slug: "renting-out",
    title: "Renting Out",
    tag: "Workspace marketplace",
    subtitle: "Multi-Role Workspace Sharing Platform (Web & Android)",
    description:
      "A workspace rental marketplace connecting workspace providers and receivers for flexible workspace rentals.",
    details:
      "Renting Out is a mobile-first workspace sharing platform built with React, TypeScript, Vite, Tailwind CSS, Firebase, and Capacitor for Android. It structures separate workflows for workspace receivers, space providers, and administrators with role-based route protection.",
    problem:
      "Independent professionals and small teams often struggle to find flexible daily or weekly commercial workspaces without long-term leases, while space owners lack a simple mobile workflow to list unused desks and cabins.",
    solution:
      "Engineered a role-separated application supporting onboarding, role selection, Firebase authentication, receiver space discovery and booking, provider listing creation, and admin moderation.",
    stack: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Capacitor",
      "Firebase",
    ],
    features: [
      "Connects workspace providers with receivers for flexible workspace rentals",
      "Dedicated onboarding, role selection, and Firebase-backed authentication screens",
      "Role-guarded Receiver, Provider, and Admin portals with Zustand state stores",
      "Packaged for mobile deployment via Capacitor 8 Android integration",
    ],
    contributions: [
      "Designed and implemented the mobile-first UI across onboarding, role selection, authentication, receiver, provider, and admin views",
      "Structured Zustand stores, route-guard logic, and Firebase Auth/Firestore configuration with security rules",
      "Configured Capacitor 8 Android packaging alongside responsive web builds",
    ],
    live: null,
    github: "https://github.com/fathilahamed2006-cmd/renting-out",
    image: "/projects/renting-out/onboarding.png",
    previewType: "app",
    previewLabel: "Renting Out · React + Vite + Capacitor App",
    screenshots: [
      {
        id: "onboarding",
        label: "Onboarding",
        path: "/auth/onboarding",
        src: "/projects/renting-out/onboarding.png",
        alt: "Renting Out workspace discovery onboarding screen",
      },
      {
        id: "bookings",
        label: "Bookings",
        path: "/auth/onboarding",
        src: "/projects/renting-out/onboarding-2.png",
        alt: "Renting Out flexible bookings on demand onboarding screen",
      },
      {
        id: "roles",
        label: "Role Select",
        path: "/auth/role-select",
        src: "/projects/renting-out/role-select.png",
        alt: "Renting Out receiver and provider role selection screen",
      },
      {
        id: "signin",
        label: "Sign In",
        path: "/auth/signin",
        src: "/projects/renting-out/signin.png",
        alt: "Renting Out workspace marketplace authentication screen",
      },
      {
        id: "mobile",
        label: "Mobile",
        path: "/auth/onboarding",
        device: "mobile",
        src: "/projects/renting-out/mobile.png",
        alt: "Renting Out responsive mobile onboarding screen",
      },
    ],
  },
  {
    slug: "multilingual-learning-chatbot",
    title: "Multilingual Learning Chatbot",
    tag: "Learning assistant",
    subtitle: "NextGen Hackathon 2026 — Team Hack Hive Concept",
    description:
      "A multilingual chatbot designed to support learning across different languages.",
    details:
      "Developed as a hackathon concept for NextGen Hackathon 2026 (Team Hack Hive), Multilingual Learning Chatbot explores how AI-assisted contextual explanation can help students understand academic topics in their preferred language rather than relying on literal word-for-word translation.",
    problem:
      "Many learners encounter academic resources only in primary global languages, and generic translation tools often lose technical nuance and step-by-step pedagogical context.",
    solution:
      "Proposed a contextual AI workflow combining intent analysis, language mapping, and adaptive concept explanations tailored to the learner's native language and study level.",
    stack: ["AI / NLP Concept", "Multilingual UX", "UI/UX Prototyping"],
    features: [
      "Contextual academic explanations adapted across multiple languages",
      "Concept UI supporting text and voice-driven study interactions",
      "Designed and pitched for NextGen Hackathon 2026 — Team Hack Hive",
    ],
    contributions: [
      "Co-designed the multilingual tutoring workflow and mobile chat interface concept",
      "Created the hackathon presentation deck illustrating the problem space, UI mockup, and AI pipeline",
    ],
    live: null,
    github: null,
    image: "/projects/multilingual-learning-chatbot/chat-concept.jpg",
    previewType: "concept",
    previewLabel: "Hackathon Concept Deck · Team Hack Hive",
    screenshots: [
      {
        id: "chat",
        label: "Chat Concept",
        path: "Mobile Tutor Mockup",
        src: "/projects/multilingual-learning-chatbot/chat-concept.jpg",
        alt: "Multilingual Learning Chatbot hackathon presentation mockup showing multilingual math explanation chat UI",
      },
      {
        id: "overview",
        label: "Overview",
        path: "NextGen Hackathon 2026",
        src: "/projects/multilingual-learning-chatbot/overview.jpg",
        alt: "Multilingual Learning Chatbot NextGen Hackathon cover slide by Team Hack Hive",
      },
      {
        id: "workflow",
        label: "AI Workflow",
        path: "Language Engine",
        src: "/projects/multilingual-learning-chatbot/workflow.jpg",
        alt: "Multilingual Learning Chatbot AI workflow architecture slide",
      },
    ],
  },
];

export const experience = [
  {
    year: "2026",
    when: "Jun – Jul 2026",
    title: "Software Development Intern",
    org: "Cognifyz Technologies",
    employmentType: "Internship",
    workMode: "Online Internship",
    summary:
      "Completed a software development internship at Cognifyz Technologies, gaining practical exposure to software development workflows, programming tasks and technical problem-solving.",
    responsibilities: [
      "Participated in online software development workflows and assigned programming tasks",
      "Gained practical exposure to real-world development tasks and technical problem-solving",
      "Recognised for dedication, coordination, communication, and attention to detail",
    ],
  },
];

export const certifications = [
  {
    id: "aws-cloud-practitioner",
    index: "01",
    title: "AWS Cloud Practitioner Essentials",
    org: "AWS Training & Certification",
    kind: "Completion Certificate",
    when: "18 December 2026",
    description:
      "Completed AWS Cloud Practitioner Essentials training covering foundational AWS cloud services, architecture concepts, security, and pricing.",
    preview: "/certificates/aws-cloud-practitioner-preview.png",
    previewAlt:
      "AWS Training & Certification Completion Certificate for AWS Cloud Practitioner Essentials awarded to Fathil Ahamed on December 18, 2026",
    certificateUrl: "/certificates/aws-cloud-practitioner-essentials.pdf",
  },
  {
    id: "intro-cyber-security",
    index: "02",
    title: "Introduction to Cyber Security",
    org: "Simplilearn",
    kind: "Completion Certificate",
    when: "8 December 2026",
    code: "11136109",
    description:
      "Completed the online Introduction to Cyber Security course on Simplilearn SkillUP covering foundational cybersecurity concepts.",
    preview: "/certificates/simplilearn-cyber-security-preview.png",
    previewAlt:
      "Simplilearn SkillUP Certificate of Completion for Introduction to Cyber Security awarded to Fathil Ahamed S on 8 December 2026",
    certificateUrl: "/certificates/simplilearn-intro-cyber-security.pdf",
  },
  {
    id: "python-foundation",
    index: "03",
    title: "Python Foundation",
    org: "Infosys Springboard",
    kind: "Course Completion",
    when: "June 1, 2026",
    description:
      "Certificate of Achievement awarded for successfully completing the Python Foundation Certification on Infosys Springboard.",
    preview: "/certificates/python-foundation-preview.png",
    previewAlt:
      "Infosys Springboard Certificate of Achievement for Python Foundation Certification awarded to Fathil Ahamed on June 1, 2026",
    certificateUrl: "/certificates/python-foundation-infosys.pdf",
    verifyUrl: "https://verify.onwingspan.com",
  },
  {
    id: "nism-nflq-2026",
    index: "04",
    title: "National Financial Literacy Quiz 2026",
    org: "NISM · SEBI",
    kind: "Quiz Participation",
    when: "2026",
    description:
      "Certificate of Participation in the National Financial Literacy Quiz 2026 (Online Round, UG Category) organized by NISM and SEBI.",
    preview: "/certificates/nism-nflq-2026-preview.png",
    previewAlt:
      "NISM and SEBI Certificate of Participation for National Financial Literacy Quiz 2026 awarded to Fathil Ahamed S",
    certificateUrl: "/certificates/nism-nflq-2026.pdf",
  },
  {
    id: "nexgen-hackathon-2026",
    index: "05",
    title: "NexGen Hackathon – 2026",
    org: "Department of Artificial Intelligence & Machine Learning",
    institution: "Hindusthan College of Engineering and Technology",
    recipient: "Fathil Ahamed S",
    kind: "Certificate of Participation",
    when: "11–12 February 2026",
    description:
      "Participated in NexGen Hackathon – 2026 organized by the Department of Artificial Intelligence & Machine Learning in association with Entrepreneurship Development Cell and Institution's Innovation Council, Hindusthan College of Engineering and Technology.",
    preview: "/certificates/nexgen-hackathon-2026-preview.png",
    previewAlt:
      "Hindusthan College of Engineering and Technology Certificate of Participation for NexGen Hackathon – 2026 awarded to Fathil Ahamed S for 11–12 February 2026",
    certificateUrl: "/certificates/nexgen-hackathon-2026.pdf",
  },
];

export const creativeServices = [
  {
    id: "wedding-nikkah",
    index: "01",
    title: "Wedding & Nikkah Design",
    description:
      "Elegant and personalized wedding and Nikkah designs with refined layouts and typography.",
    cover: "/gallery/wedding-nikkah-frame.jpg",
    coverAlt: "Framed Wedding and Nikkah Arabic heart calligraphy keepsake design",
    samples: [
      {
        id: "nikkah-frame",
        title: "Framed Nikkah Calligraphy Gift",
        format: "Framed Artwork · Floral & Arabic Calligraphy",
        src: "/gallery/wedding-nikkah-frame.jpg",
        alt: "Framed Wedding and Nikkah Arabic heart calligraphy keepsake design",
      },
      {
        id: "nikkah-invite",
        title: "Nikkah Ceremony Design",
        format: "Print & Digital Layout",
        src: "/gallery/nikkah-invitation-design.jpg",
        alt: "Custom Nikkah invitation card layout with Islamic calligraphy and floral borders",
      },
    ],
  },
  {
    id: "invitation-design",
    index: "02",
    title: "Invitation Design",
    description:
      "Creative and customized invitation designs for special occasions and celebrations.",
    cover: "/gallery/nikkah-invitation-design.jpg",
    coverAlt: "Custom Nikkah invitation card layout with lantern and floral accents",
    samples: [
      {
        id: "invitation-nikkah",
        title: "Custom Nikkah Invitation Card",
        format: "Print & Digital Invitation",
        src: "/gallery/nikkah-invitation-design.jpg",
        alt: "Custom Nikkah invitation card layout with lantern and floral accents",
      },
      {
        id: "invitation-keepsake",
        title: "Matching Framed Keepsake Layout",
        format: "Custom Typography & Floral Frame",
        src: "/gallery/wedding-nikkah-frame.jpg",
        alt: "Matching framed Nikkah calligraphy artwork",
      },
    ],
  },
  {
    id: "arabic-calligraphy",
    index: "03",
    title: "Arabic Calligraphy",
    description:
      "Custom Arabic name calligraphy available in manual, digital and framed artwork formats.",
    cover: "/gallery/arabic-calligraphy-fathil.jpg",
    coverAlt: "Custom Arabic name calligraphy artwork for Fathil Ahamed",
    samples: [
      {
        id: "calligraphy-fathil-gold",
        title: "Fathil Ahamed — Digital Name Calligraphy",
        format: "Digital Artwork",
        src: "/gallery/arabic-calligraphy-fathil.jpg",
        alt: "Custom Arabic name calligraphy artwork for Fathil Ahamed in blue and gold accents",
      },
      {
        id: "calligraphy-fathil-blue",
        title: "Fathil Ahamed — Blue Script Calligraphy",
        format: "Digital Script Artwork",
        src: "/gallery/arabic-calligraphy-blue.jpg",
        alt: "Custom Arabic name calligraphy artwork in blue script",
      },
      {
        id: "calligraphy-framed",
        title: "Heart Arabic Name Calligraphy Frame",
        format: "Framed Artwork",
        src: "/gallery/wedding-nikkah-frame.jpg",
        alt: "Framed heart-shaped Arabic calligraphy artwork",
      },
    ],
  },
];
