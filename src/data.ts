import { Project, Skill, TimelineItem, BeliefItem } from './types';

export const ABOUT_CARDS = [
  {
    title: "Beautiful UI",
    highlight: "I believe products should be memorable.",
    description: "Design is not just what it looks like, it's how it works. I blend precise motion design, crisp typography, and responsive visual systems to build products that command attention and leave a lasting impression.",
    icon: "Sparkles"
  },
  {
    title: "Performance",
    highlight: "Fast interfaces create trust.",
    description: "Every millisecond is an opportunity to delight or lose a user. I build on lightweight architectures, optimize build bundles, and prioritize asset loading to deliver fluid, instantaneous user experiences.",
    icon: "Zap"
  },
  {
    title: "Clean Engineering",
    highlight: "Maintainable architecture matters.",
    description: "A gorgeous frontend needs a robust backbone. I write self-documenting TypeScript, modular component layouts, and predictable state pipelines that make scaling clean, cooperative, and sustainable.",
    icon: "Cpu"
  }
];

export const PROJECTS: Project[] = [
  {
    id: "atlasai",
    name: "AtlasAI",
    tagline: "AI-Powered Travel Planning Reimagined Through Intelligent Design.",
    description: "AtlasAI is a premium AI-inspired travel planning platform that enables users to discover destinations, generate personalized travel itineraries, estimate budgets, and explore curated experiences through an immersive modern interface. The project combines interactive design, thoughtful UX, and scalable frontend architecture to deliver a next-generation travel experience.",
    longDescription: "AtlasAI is a modern frontend web application that reimagines digital travel planning through an AI-inspired user experience. Rather than functioning as a traditional booking platform, the application focuses on helping users discover destinations, visualize itineraries, estimate travel budgets, and explore curated experiences within a visually immersive environment. Built using React and a modular component architecture, AtlasAI emphasizes scalability, maintainability, and reusable design systems. Interactive destination cards, budget analytics, itinerary workspaces, animated transitions, and responsive layouts work together to create a seamless user journey. The project demonstrates how modern frontend engineering can transform complex travel information into an intuitive, engaging, and visually polished product while maintaining excellent performance across devices.",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80",
    images: [
      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&w=600&q=80"
    ],
    features: [
      "AI-inspired intelligent travel planner interface",
      "Interactive destination discovery with premium visual cards",
      "Personalized itinerary workspace with timeline-based planning",
      "Budget analytics dashboard with travel cost insights",
      "Beautiful modern UI featuring glassmorphism, gradients, and micro-interactions",
      "Responsive layouts optimized for desktop, tablet, and mobile devices",
      "Modular React component architecture for scalability",
      "Smooth animations and immersive user experience throughout the application"
    ],
    techStack: ["React", "JavaScript (ES6+)", "Tailwind CSS", "Framer Motion", "React Router", "React Icons", "Vite", "Responsive Web Design"],
    github: "https://github.com/tanvidalvi552-lab/AtlasAI",
    live: "https://atlas-ai-kav5.vercel.app/",
    challenges: "The primary engineering challenge was designing a feature-rich travel platform that remained visually elegant without overwhelming users. This was solved by organizing the application into modular, reusable components with clear visual hierarchy, allowing complex travel planning features such as itineraries, destination exploration, and budget analytics to coexist within a clean and intuitive interface.",
    color: "from-[#4F8CFF] to-[#22D3EE]",
    accentColor: "#4F8CFF",
    category: "AI & Automation",
    caseStudy: {
      overview: "AtlasAI was created to explore how artificial intelligence and modern frontend design can redefine the digital travel planning experience. Instead of building another travel booking website, the goal was to design a premium product that inspires exploration while helping users visualize their entire journey through interactive planning tools, intelligent recommendations, and immersive storytelling. The project focuses on combining aesthetic excellence with scalable frontend engineering.",
      problem: "Traditional travel websites often overwhelm users with excessive information, fragmented booking flows, and uninspiring interfaces. Planning a trip usually requires switching between multiple platforms for destinations, budgets, itineraries, and travel recommendations. This fragmented experience creates unnecessary complexity and reduces user engagement.",
      research: "The project was inspired by studying premium travel platforms, AI productivity tools, and modern SaaS applications to understand how users interact with information-rich interfaces. Research focused on user journey mapping, information hierarchy, dashboard layouts, travel planning workflows, and contemporary UI trends to design an experience that balances functionality with visual elegance.",
      designProcess: "The interface follows a premium futuristic design language built around deep navy backgrounds, soft gradients, glassmorphism, and vibrant accent colors. Large editorial typography establishes a strong visual hierarchy, while animated destination cards, interactive dashboards, and immersive hero sections guide users naturally through the experience. Every component was designed to feel like part of a cohesive digital product rather than a collection of independent pages.",
      development: "AtlasAI was developed using React's component-driven architecture with reusable UI components and scalable folder organization. Tailwind CSS was used to create a consistent design system, while Framer Motion added smooth animations, page transitions, and interactive micro-interactions. The application structure separates layouts, sections, reusable components, and utility functions to improve maintainability and support future expansion into a full-stack travel platform.",
      challenges: "One of the biggest challenges was balancing visual richness with usability. Initial prototypes included numerous interactive elements that competed for user attention and reduced clarity. The solution involved simplifying the visual hierarchy, grouping related information into focused sections, and introducing progressive disclosure techniques. This allowed users to explore travel information naturally while preserving the immersive and premium feel of the interface without compromising responsiveness or performance.",
      whatILearned: "Developing AtlasAI strengthened my understanding of designing information-rich interfaces, building scalable frontend architectures, and creating immersive user experiences through thoughtful interaction design. The project reinforced the importance of balancing aesthetics with usability while improving my skills in responsive design, reusable component systems, animation workflows, and modern React application architecture."
    }
  },
  {
    id: "ironpulse",
    name: "IronPulse",
    tagline: "Redefining the Modern Fitness Experience Through Premium Digital Design.",
    description: "IronPulse is a premium gym and fitness landing page that combines modern UI design, engaging animations, and responsive layouts to create an immersive digital experience. The project focuses on transforming a traditional fitness website into a visually compelling product that strengthens brand identity and user engagement.",
    longDescription: "IronPulse is a modern frontend web application designed to showcase a premium fitness brand through high-end visual storytelling and intuitive user experience. The application emphasizes clean component architecture, reusable UI patterns, responsive layouts, and interactive micro-animations to deliver a polished browsing experience across all devices. Built with React and Tailwind CSS, the project follows a modular design system where sections such as the hero banner, facilities, membership plans, testimonials, and call-to-action components are independently reusable. Smooth transitions and carefully crafted visual hierarchy guide users naturally through the website while maintaining excellent readability and performance. Rather than functioning as a simple landing page, IronPulse demonstrates how modern frontend engineering can enhance brand perception through thoughtful interaction design and scalable architecture.",
    image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=1200&q=80",
    images: [
      "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=600&q=80"
    ],
    features: [
      "Premium full-screen hero section with engaging visual hierarchy",
      "Responsive multi-section landing page optimized for desktop, tablet, and mobile",
      "Smooth scroll animations and interactive micro-interactions",
      "Modular reusable React component architecture",
      "Premium fitness branding with consistent design system",
      "Membership plans, facilities showcase, testimonials, and CTA sections",
      "Optimized user experience with clean navigation and responsive layouts",
      "Modern UI inspired by high-end commercial fitness brands"
    ],
    techStack: ["React", "JavaScript (ES6+)", "Tailwind CSS", "Framer Motion", "React Icons", "Vite", "CSS Animations", "Responsive Web Design"],
    github: "https://github.com/tanvidalvi552-lab/IronPulse",
    live: "https://iron-pulse-ajdh597ei-justripit.vercel.app/",
    challenges: "The primary engineering challenge was maintaining a visually rich user interface while ensuring responsiveness, consistency, and performance across different screen sizes. This was solved by building a modular component architecture combined with a reusable design system, allowing each section to remain visually independent while maintaining consistent spacing, typography, animations, and layout behavior throughout the application.",
    color: "from-[#7C3AED] to-[#FF4F8C]",
    accentColor: "#7C3AED",
    category: "Luxury Lifestyle & Health",
    caseStudy: {
      overview: "IronPulse was developed to explore how premium interface design influences user perception of digital products. Rather than creating a conventional gym website, the goal was to design an experience that reflects the quality and professionalism of a luxury fitness brand. The project combines modern frontend technologies with thoughtful visual storytelling to demonstrate how strong UI design can strengthen brand identity and improve user engagement.",
      problem: "Many fitness websites rely on outdated layouts, inconsistent visual hierarchy, and generic templates that fail to communicate a premium brand experience. These designs often struggle to capture user attention, reduce engagement, and make it difficult for businesses to differentiate themselves in a highly competitive industry.",
      research: "The design process involved studying premium fitness brands, modern SaaS landing pages, and award-winning web interfaces to understand current UI trends. Special attention was given to typography, spacing, section sequencing, color psychology, and conversion-focused layouts. The objective was to create a visually engaging user journey that balances aesthetics with usability.",
      designProcess: "The interface was built around a dark premium theme accented with vibrant cyan highlights to reinforce strength, energy, and professionalism. Large typography, spacious layouts, glass-inspired elements, subtle gradients, and carefully placed visual emphasis create a clean and modern experience. Every section follows a consistent design language, allowing users to move naturally through the website without visual clutter.",
      development: "The application was developed using React's component-based architecture, enabling each section of the website to remain modular and reusable. Tailwind CSS provided a scalable utility-first styling system, while Framer Motion was used to introduce smooth animations and section transitions. The layout was optimized for responsiveness using flexible grid systems, reusable containers, and adaptive spacing strategies to ensure consistent presentation across devices.",
      challenges: "One of the biggest challenges was creating a premium visual experience without sacrificing maintainability or responsive behavior. Early versions contained repetitive styling and inconsistent spacing across sections. To solve this, a reusable design system was established with standardized spacing, typography scales, button components, and layout containers. This significantly improved code organization while ensuring a cohesive visual experience throughout the application.",
      whatILearned: "Developing IronPulse strengthened my understanding of modern frontend architecture, responsive web design, reusable component systems, and user-centered interface design. The project reinforced the importance of visual hierarchy, consistency, and micro-interactions in creating engaging digital experiences. It also improved my ability to translate branding concepts into scalable, production-ready frontend applications that balance aesthetics with performance."
    }
  },
  {
    id: "cipherguard",
    name: "CipherGuard Analyzer",
    tagline: "Advanced Password Intelligence Platform for Modern Digital Security.",
    description: "CipherGuard Analyzer is a cybersecurity-focused web application that evaluates password strength using modern heuristics, entropy analysis, breach detection concepts, and crack-time estimation. It transforms complex security metrics into an intuitive and educational user experience.",
    longDescription: "CipherGuard Analyzer is a frontend cybersecurity application designed to educate users about password security through interactive analysis and modern visualization. Instead of relying solely on traditional password validation rules, the platform presents advanced metrics such as password entropy, estimated crack time, strength scoring, and breach exposure indicators in a clean futuristic interface. The application follows a modular component architecture built with React, enabling reusable UI components, efficient state management, and responsive rendering. The interface emphasizes clarity by combining animated feedback, structured information cards, and visual security indicators, allowing users to understand not only whether a password is strong but also why it receives a particular security rating.",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1200&q=80",
    images: [
      "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=600&q=80"
    ],
    features: [
      "Advanced Password Strength Analysis using modern heuristic evaluation",
      "Information Entropy Calculation to estimate password randomness",
      "Estimated Password Crack Time visualization",
      "Security Score Dashboard with dynamic indicators",
      "Cyberpunk-inspired responsive user interface",
      "Educational security explanations for every metric",
      "Smooth animations and futuristic micro-interactions",
      "Fully responsive desktop and mobile experience"
    ],
    techStack: ["React", "JavaScript (ES6+)", "Tailwind CSS", "Framer Motion", "React Icons", "Vite", "CSS Animations", "Responsive Design Principles"],
    github: "https://github.com/tanvidalvi552-lab/cipherguard-analyzer",
    live: "https://cipherguard-analyzer.onrender.com",
    challenges: "One of the primary engineering challenges was transforming multiple password evaluation metrics into a cohesive and intuitive user experience without overwhelming users. The solution involved designing a modular component architecture where each security metric was independently calculated and rendered inside reusable information cards, allowing the interface to remain scalable, responsive, and visually organized while maintaining smooth real-time updates during password analysis.",
    color: "from-[#22D3EE] to-[#7C3AED]",
    accentColor: "#22D3EE",
    category: "Cybersecurity & Web Ops",
    caseStudy: {
      overview: "CipherGuard Analyzer was built to bridge the gap between technical cybersecurity concepts and everyday users. While many password checkers simply classify passwords as 'weak' or 'strong,' this project aims to educate users by exposing the underlying factors that influence password security. The application combines modern frontend engineering with an immersive cyber-themed design to create an interactive learning experience rather than just a validation tool.",
      problem: "Most password validation tools provide minimal feedback, leaving users unaware of why their passwords are considered insecure. They often rely on outdated rule-based systems and fail to explain concepts such as entropy, crack time estimation, or password predictability. This lack of transparency reduces user awareness and encourages poor password practices.",
      research: "The project began with researching modern password security principles, including entropy measurement, heuristic scoring techniques, password complexity recommendations, and user experience patterns commonly found in cybersecurity dashboards. Existing password analyzers and security education platforms were studied to understand how complex technical concepts could be presented in a visually accessible manner.",
      designProcess: "The visual design follows a futuristic cybersecurity aesthetic inspired by digital terminals and modern security operations centers. Cyan accent colors, subtle grid backgrounds, glowing information cards, and animated transitions were used to reinforce the cybersecurity theme while maintaining readability. The layout prioritizes visual hierarchy, allowing users to focus on one security metric at a time without cognitive overload.",
      development: "The application was developed using a component-based architecture in React. Each password metric was encapsulated within reusable components, enabling modular development and easier future scalability. State management was structured to update the interface instantly as users interact with the password analyzer. Tailwind CSS was used to maintain a consistent design system while Framer Motion enhanced the user experience with smooth animations and transitions.",
      challenges: "A significant challenge was balancing visual complexity with usability. Displaying multiple security indicators simultaneously risked overwhelming users and reducing readability. To solve this, the interface was redesigned into clearly separated information modules, each focused on a single security concept. Progressive visual hierarchy, consistent spacing, and subtle animations ensured that users could interpret advanced security data quickly without sacrificing the futuristic aesthetic or application performance.",
      whatILearned: "Building CipherGuard Analyzer strengthened my understanding of component-driven frontend architecture, responsive UI design, state management, and the importance of translating technical concepts into intuitive user experiences. It also reinforced the value of designing interfaces that educate users rather than simply presenting data, while improving my ability to build visually cohesive, production-quality applications using modern frontend technologies."
    }
  }
];

export const TECH_STACK: Skill[] = [
  {
    name: "React",
    description: "Crafting highly modular and interactive virtual dom architectures with state-of-the-art hooks.",
    category: "frontend",
    icon: "Atom",
    color: "#4F8CFF"
  },
  {
    name: "JavaScript",
    description: "Standard modern ECMAScript with advanced asynchronous programming and memory management.",
    category: "frontend",
    icon: "FileCode2",
    color: "#FACC15"
  },
  {
    name: "Tailwind",
    description: "Configuring custom design systems, modern utility-first tokens, and pristine responsive sizing.",
    category: "frontend",
    icon: "Layers",
    color: "#22D3EE"
  },
  {
    name: "Framer Motion",
    description: "Creating professional 60 FPS page transitions, custom magnetic items, and physics-based physics.",
    category: "frontend",
    icon: "Sparkles",
    color: "#7C3AED"
  },
  {
    name: "Vite",
    description: "Supercharging local development and packing optimized, bundle-split, high-speed static sites.",
    category: "tools",
    icon: "Zap",
    color: "#FF4F8C"
  },
  {
    name: "Git",
    description: "Structuring clean branch strategies, collaborative commit histories, and automated CI pipelines.",
    category: "tools",
    icon: "GitBranch",
    color: "#F05032"
  }
];

export const JOURNEY: TimelineItem[] = [
  {
    year: "2025 (Q1)",
    title: "Started learning React",
    description: "Dived deep into Virtual DOM systems, component life cycles, and state models to transcend standard markup paradigms."
  },
  {
    year: "2025 (Q2)",
    title: "Built IronPulse",
    description: "Released an interactive fitness sequencing web app, testing custom swipe matrices and responsive layout systems on mobile."
  },
  {
    year: "2025 (Q3)",
    title: "Built CipherGuard",
    description: "Engineered a cybersecurity port-telemetry simulator, refining neon GPU transitions and custom vector animation pipelines."
  },
  {
    year: "2025 (Q4)",
    title: "Built AtlasAI",
    description: "Launched our flagship multi-LLM comparison board, combining Node streams and token buffer strategies to manage heavy payloads."
  },
  {
    year: "2026 (Q1)",
    title: "Performance Optimization",
    description: "Optimized rendering loops, built custom hooks, and minimized initial bundle sizes for instantaneous page speeds."
  },
  {
    year: "2026 (Q2)",
    title: "Started Freelancing",
    description: "Contracted with local premium digital agencies to build fast, lightweight digital products for series-A startups."
  },
  {
    year: "2026 (Q3)",
    title: "Polishing Digital Experiences",
    description: "Now crafting rich, fluid web experiences that merge editorial typography, pristine layouts, and complex physics-based micro-interactions."
  }
];

export const BELIEFS: BeliefItem[] = [
  {
    title: "Beautiful Design",
    subtitle: "Aesthetic Intent",
    description: "I believe that professional polish is not optional. When every line, shadow, margin, and letter is aligned with absolute intent, it commands user respect.",
    icon: "Eye"
  },
  {
    title: "Performance",
    subtitle: "Absolute Speed",
    description: "Interfaces must respond immediately. Lag is an engineering failure. I optimize code, cache intelligently, and ensure interactions respond in under 16ms.",
    icon: "TrendingUp"
  },
  {
    title: "Clean Code",
    subtitle: "Scalable Engineering",
    description: "Code should be written to be read by humans. Readable, modular, typed TypeScript codebases ensure that teams can expand products infinitely.",
    icon: "Code"
  }
];
