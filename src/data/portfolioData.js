const BASE = import.meta.env.BASE_URL || '/';

export const PORTFOLIO_DATA = {
  personalInfo: {
    fullName: "Gokavarapu S V S Manikanta Raju",
    shortName: "Manikanta Raju",
    title: "Electronics & Communication Engineer",
    subtitle: "Quantum Computing • VLSI Design • AWS Cloud • Full-Stack Systems",
    email: "gokavarapumanikantaraju@gmail.com",
    phone: "+91 8639666374",
    linkedin: "https://linkedin.com/in/g-manikanta-raju",
    linkedinName: "G.Manikanta raju",
    github: "https://github.com/gokavarapumanikantaraju-droid",
    githubName: "gokavarapumanikantaraju-droid",
    location: "Andhra Pradesh, India",
    bio: "Electronics and Communication Engineer specializing in Quantum Circuit Simulation, VLSI Systems, AWS Cloud Infrastructure, and IoT Embedded Technologies. Recognized as 2nd Place Runner-Up in AQVH 2025 for engineering a multi-qubit Quantum State Visualizer with Bloch sphere modeling. Proven industry experience in photovoltaic solar manufacturing quality control and acoustic hardware QA.",
    quickFacts: [
      { label: "Education", value: "B.Tech in ECE (Pursuing) • BVC College of Engineering" },
      { label: "Diploma", value: "76.57% • VSM College of Engineering (2021-2024)" },
      { label: "Key Achievement", value: "AQVH 2025 Semifinal 2nd Place Winner (QUANTUM CHALLENGERS)" },
      { label: "Core Expertise", value: "Quantum Computing, VLSI, AWS, Embedded IoT" }
    ],
    photoOriginal: `${BASE}assets/profile_professional.png`,
    photoUiStyled: `${BASE}assets/profile_professional.png`
  },
  
  skills: {
    languages: [
      { name: "C", level: "Advanced", desc: "Low-level system programming, hardware register control, microcontroller logic" },
      { name: "Python", level: "Advanced", desc: "Quantum circuit simulation, partial trace computation, automation & data analysis" },
      { name: "Java", level: "Intermediate", desc: "Object-oriented software development & application architecture" }
    ],
    coreEngineering: [
      { name: "VLSI Design", level: "Certified", desc: "Digital circuit synthesis, logic gates, FPGA prototyping (JNTUK Certified)" },
      { name: "Embedded Systems", level: "Advanced", desc: "Microcontroller programming, sensor integration, Arduino, NAND logic gates" },
      { name: "Quantum Computing", level: "Award-Winning", desc: "Multi-qubit simulation, Bloch sphere state representation, matrix math" }
    ],
    cloudAndWeb: [
      { name: "AWS Cloud", level: "Proficient", desc: "Cloud computing fundamentals, scalable architecture, cloud deployment" },
      { name: "UI/UX Design", level: "Proficient", desc: "Modern human-centered design, interactive visualizers, modern UI layout" },
      { name: "Full Stack", level: "Certified", desc: "End-to-end web system architecture & responsive application design (JNTUK Certified)" }
    ],
    softSkills: [
      { name: "Active Listening", desc: "Effective communication and active collaboration in multi-disciplinary teams" },
      { name: "Team Work", desc: "Proven track record leading QUANTUM CHALLENGERS to AQVH 2025 semifinals 2nd place" },
      { name: "Self-Learning", desc: "Proactive mastery of emerging tech stacks in quantum algorithms & VLSI" }
    ]
  },

  projects: [
    {
      id: "quantum-visualizer",
      title: "Quantum State Visualizer",
      category: "Quantum Computing & Research",
      tagline: "AQVH 2025 Semifinal 2nd Place (RUNNERS) & Finalist",
      image: `${BASE}assets/quantum_visualizer.jpg`,
      featured: true,
      description: "Developed an interactive Quantum State Visualizer to simulate and render multi-qubit quantum circuits using 3D Bloch sphere vector representations.",
      timeline: "AQVH 2025 Hackathon",
      team: "QUANTUM CHALLENGERS (Team Member)",
      problem: "Understanding complex multi-qubit quantum state transformations and partial trace operations is mathematically abstract and difficult to visualize intuitively.",
      solution: "Engineered a high-performance quantum simulation pipeline that computes state vectors, partial traces, and renders dynamic 3D Bloch sphere projections for multi-qubit systems.",
      results: [
        "Secured 2nd Place (RUNNERS) in the national AQVH 2025 Semifinals",
        "Advanced directly to the AQVH 2025 National Finals",
        "Interactive state visualization enabled real-time quantum circuit analysis"
      ],
      techStack: ["Python", "Quantum Computing", "Bloch Sphere", "Matrix Math", "Partial Trace Analysis", "UI/UX"]
    },
    {
      id: "smart-blind-stick",
      title: "Smart Blind Stick Using IoT",
      category: "Embedded IoT & Assistive Hardware",
      tagline: "Real-time multi-modal feedback obstacle navigation system",
      image: `${BASE}assets/smart_stick.jpg`,
      featured: true,
      description: "Designed and prototyped an intelligent assistive walking stick for visually impaired individuals, integrating Arduino, ultrasonic sonar, IR sensors, and NAND logic gates.",
      timeline: "Academic Prototyping",
      problem: "Visually impaired individuals face safety hazards from undetected elevated or low-level obstacles and varied surrounding environmental conditions.",
      solution: "Integrated ultrasonic sensors, IR sensors, and NAND gates into a low-latency feedback loop that alerts users via multi-modal haptic vibrations, acoustic tones, and LED status cues.",
      results: [
        "Enhanced mobility & obstacle avoidance accuracy in real-time testing",
        "Pattern-based feedback customization for indoor and outdoor surroundings",
        "Energy-efficient circuit design utilizing NAND logic gating"
      ],
      techStack: ["Arduino", "IoT Sensors", "Ultrasonic", "IR Sensors", "NAND Logic Gates", "C Programming", "Haptic Motors"]
    },
    {
      id: "ecommerce-analytics-dashboard",
      title: "E-Commerce Sales Data Analytics Dashboard",
      category: "Data Analytics & Business Intelligence",
      tagline: "Interactive Power BI KPI & customer segmentation on 50,000+ sales records",
      featured: false,
      metric: "50,000+ Records Analyzed",
      description: "Analyzed 50,000+ e-commerce sales records to identify customer purchasing patterns, sales trends, and revenue insights using Python (Pandas), Excel, and Power BI.",
      timeline: "Analytics Project",
      problem: "Raw high-volume e-commerce transaction data contained missing values, duplicates, and unsegmented sales trends that obscured revenue drivers.",
      solution: "Cleaned and transformed datasets using Python (Pandas) and Excel, then built an interactive Power BI dashboard tracking KPIs, sales trends, product performance, regional analysis, and customer segmentation.",
      results: [
        "Cleaned and processed 50,000+ transaction records with zero duplicate inflation",
        "Delivered interactive Power BI visuals for KPIs, regional splits, and customer segments",
        "Surfaced insights on top-selling products, seasonal demand, and high-value customers"
      ],
      techStack: ["Python", "Pandas", "Excel", "Power BI", "Data Cleaning", "KPI Dashboards"]
    },
    {
      id: "digital-dice",
      title: "Programmable Digital Dice System",
      category: "Digital Electronics & Embedded Logic",
      tagline: "Microcontroller-driven random number generator for games",
      image: `${BASE}assets/solar_qa.jpg`,
      featured: false,
      description: "Developed a functional digital dice system for games like Ludo using a pushbutton interface, programmable LED arrays, and electronic logic circuitry.",
      timeline: "Electronics Lab Project",
      problem: "Traditional physical dice are easily lost or biased; mechanical rolling can be inconvenient in digital/hybrid board games.",
      solution: "Programmed an embedded circuit that triggers pseudo-random number generation upon button press, illuminating an LED layout representing values 1 through 6.",
      results: [
        "Instantaneous zero-lag LED output upon button trigger",
        "Robust hardware prototype built with discrete electronic components",
        "Verified uniform random probability distribution"
      ],
      techStack: ["Microcontroller C", "LED Logic Arrays", "Push-button Circuitry", "Digital Electronics"]
    }
  ],

  experience: [
    {
      company: "Avishkaran Pvt Ltd (MIVI)",
      role: "Quality Assurance Intern",
      period: "Mar 2024 – May 2024",
      location: "India",
      department: "MIVI Earbuds Quality Department",
      highlights: [
        "Worked directly in the Quality Department for MIVI wireless earbuds manufacturing line.",
        "Inspected incoming raw materials, in-process acoustic assemblies, and finished consumer hardware.",
        "Executed functional and visual tests on earbuds to check acoustic sound quality, Bluetooth connectivity, and cosmetic fit/finish.",
        "Documented daily inspection results and reported defective units to the production engineering team for root-cause correction."
      ]
    },
    {
      company: "Premier Energies",
      role: "Manufacturing & Quality Intern",
      period: "Dec 2023 – Mar 2024",
      location: "India",
      department: "Solar Cell & Module Manufacturing",
      highlights: [
        "Handled multi-stage production processes in industrial solar cell and solar panel manufacturing.",
        "Performed stringent quality control checks at every manufacturing phase to comply with clean energy standards.",
        "Operated specialized machinery for silicon cell interconnection, thermal lamination, and PV module assembly.",
        "Maintained detailed daily production records and reported defect metrics to the quality management team."
      ]
    }
  ],

  certifications: [
    {
      title: "Government AQVH 2025 Runner-Up Award",
      issuer: "AQVH 2025 National Committee",
      date: "2025",
      details: "Secured 2nd Place (RUNNERS) in AQVH 2025 Semifinals & competed as a Finalist with QUANTUM CHALLENGERS.",
      badge: "National Award"
    },
    {
      title: "Introduction to Generative AI",
      issuer: "IBM SkillsBuild",
      date: "February 2026",
      credentialId: "ALM-COURSE_4058859",
      details: "Completed the 4-hour IBM SkillsBuild course covering foundational Generative AI concepts (Adobe Learning Manager record).",
      badge: "Generative AI",
      link: `${BASE}certificates/ibm-generative-ai.pdf`
    },
    {
      title: "QT-02 Foundations of Quantum Technologies (FDP)",
      issuer: "E&ICT Academy, MNIT Jaipur & APSCHE (MeitY / TCS)",
      date: "Sep – Oct 2025",
      credentialId: "MNITJ/APSCHE/FQT/45260/2025",
      details: "Completed 40-hour (3-credit equivalent) Faculty Development Programme with Excellent performance, endorsed by AICTE/UGC.",
      badge: "Quantum Computing",
      link: `${BASE}certificates/qt02-quantum-technologies.pdf`
    },
    {
      title: "Startup Business Management Program",
      issuer: "AP Innovation Society & RTIH (Avishkandhra)",
      date: "August 2025",
      details: "Completed the Startup Business Management e-learning course and took the Avishkandhra pledge to drive innovation.",
      badge: "Entrepreneurship",
      link: `${BASE}certificates/avishkandhra-startup-management.pdf`
    },
    {
      title: "Communication Skills",
      issuer: "TCS iON (Tata Consultancy Services)",
      date: "May 2025",
      credentialId: "91306-28355079-1016",
      details: "Completed training in verbal, non-verbal, effective communication, and overcoming communication barriers.",
      badge: "Soft Skills",
      link: `${BASE}certificates/tcs-ion-communication-skills.pdf`
    },
    {
      title: "Full Stack Development Workshop (ECENTRA 2K25)",
      issuer: "JNTU-GV College of Engineering Vizianagaram (IEEE)",
      date: "February 2025",
      details: "Participated in the Full Stack Development workshop during the National Level Technical Symposium ECENTRA 2K25.",
      badge: "Software",
      link: `${BASE}certificates/jntugv-fullstack-ecentra-2k25.jpg`
    },
    {
      title: "VLSI Design Certification",
      issuer: "JNTUK Vizianagaram",
      date: "February 2025",
      details: "Certified in Very Large Scale Integration (VLSI) digital circuit design and synthesis principles.",
      badge: "Core Engineering"
    },
    {
      title: "Full Stack Certification",
      issuer: "JNTUK Vizianagaram",
      date: "February 2025",
      details: "Certified in modern Full Stack web architecture and software engineering methodologies.",
      badge: "Software"
    },
    {
      title: "VLSI Summer Internship",
      issuer: "CSC India (Government Certification)",
      date: "Internship",
      details: "Government-certified VLSI Summer Internship completed through CSC India.",
      badge: "VLSI / Hardware"
    },
    {
      title: "Android Application Development",
      issuer: "APSSDC (Govt. of Andhra Pradesh)",
      date: "September 2024",
      credentialId: "SDC/24-25/AAD/271",
      details: "Completed the Skill Development Program on Android Application Development (Sep 23–28, 2024).",
      badge: "Mobile Dev",
      link: `${BASE}certificates/apssdc-android-dev.pdf`
    },
    {
      title: "Buds Manufacturing Quality Certification",
      issuer: "Avishkaran Pvt Ltd (MIVI)",
      date: "March 2024",
      details: "Certified in acoustic device quality inspection and consumer hardware manufacturing procedures.",
      badge: "Hardware QA"
    }
  ],

  education: [
    {
      institution: "B V C College of Engineering",
      degree: "Bachelor of Technology in Electronics and Communication Engineering",
      status: "Pursuing",
      period: "2024 – Present",
      details: "Focusing on Quantum Circuit Algorithms, VLSI Systems, Cloud Infrastructure, and Embedded Hardware Engineering."
    },
    {
      institution: "V S M College of Engineering",
      degree: "Diploma in Electronics and Communication Engineering",
      status: "Completed",
      period: "June 2021 – May 2024",
      score: "76.57%",
      details: "Graduated with 76.57% score. Specialized in basic electronics, microcontroller programming, circuit analysis, and digital logic."
    }
  ],

  publications: [
    {
      title: "Quantum State Visualizer: An Interactive Tool for Multi-Qubit System Analysis Using Partial Trace and Bloch Sphere Representation",
      description: "Developed a research paper on multi-qubit quantum state analysis using partial trace computation and interactive 3D Bloch sphere visualization.",
      tag: "Research Paper"
    }
  ],

  startup: {
    name: "Health & Nutrition Venture",
    role: "Founder & Operations Lead",
    tagline: "Nutritious meal boxes & freshly cold-pressed juices startup",
    description: "Founded and managed an innovative health-focused entrepreneurial venture delivering fresh, nutritious meal boxes and cold-pressed juices to health-conscious consumers.",
    responsibilities: [
      "Led end-to-end product development, nutrition formulation, and quality assurance.",
      "Managed daily business operations, supply chain logistics, and direct customer relations.",
      "Executed targeted digital marketing and growth campaigns to expand local customer reach."
    ]
  }
};
