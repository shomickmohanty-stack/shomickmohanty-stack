export const profileData = {
  name: "Shomick Mohanty",
  title: "Multi-Disciplinary Engineering Executive",
  location: "Mumbai/Thane Region, India",
  email: "shomickmohanty@gmail.com",
  linkedin: "https://linkedin.com/in/shomickmohanty",
  github: "https://github.com/shomickmohanty",
};

export const executiveSnapshot = {
  headline: "Engineering at the Intersection of Physical Systems & Intelligent Code.",
  summary: `Multi-disciplinary engineering executive and serial technical founder with over a decade of deep lifecycle experience bridging complex physical hardware systems with advanced enterprise software architectures. Proven track record of scaling technology ventures from first-principles design and cross-functional team building to rigorous global safety and regulatory certifications. Specialized in deploying heavy-duty systems—ranging from aerospace structures and certified electric vehicle platforms to agentic AI document automation pipelines—engineered for high-stakes commercial environments.`,
  valueProposition: `An elite technical strategist uniquely positioned to serve as a high-bandwidth CTO, technical consultant, or systems architect. Capable of driving complex mechanical, electronic, and software tracks concurrently while maintaining clean corporate IP structures and seamless execution velocities.`,
};

export const metricPills = [
  { label: "10+ Years", sublabel: "Multi-Domain Leadership" },
  { label: "2x Founder", sublabel: "Built & Scaled Ventures" },
  { label: "Hardware + Software", sublabel: "Full-Stack Mastery" },
];

export const domains = [
  {
    id: "aerospace",
    title: "Aerospace & UAV Structural Engineering",
    description: "Composite structural design, fatigue analysis, and interface control document (ICD) configuration for civil, commercial, and agricultural UAV platforms.",
    icon: "Plane",
    tags: ["Composite Structures", "Fatigue Analysis", "ICD Config", "CFD Modeling", "Patent Pipeline"],
  },
  {
    id: "ev",
    title: "Electric Vehicle Systems & Homologation",
    description: "Full vehicle system architecture, high-voltage BMS integration, drivetrain design, and ARAI homologation compliance for indigenous EV platforms.",
    icon: "BatteryCharging",
    tags: ["BMS Architecture", "Drivetrain", "ARAI Certification", "DFMEA/PFMEA", "CAN Bus"],
  },
  {
    id: "industrial",
    title: "Automated Industrial Control Systems",
    description: "Process safety, manufacturing automation, and electromechanical system modernization for high-throughput industrial packaging and safety lines.",
    icon: "Cpu",
    tags: ["IEC 13849", "PLC Logic", "Safety Systems", "BOM Management", "Process Automation"],
  },
  {
    id: "software",
    title: "Enterprise Software & AI Workflows",
    description: "Full-stack SaaS platforms, agentic LLM orchestration, computer vision pipelines, and document intelligence systems for enterprise multi-tenant deployments.",
    icon: "Terminal",
    tags: ["Next.js", "FastAPI", "Agentic AI", "YOLOv8", "PostgreSQL"],
  },
];

export const milestones = [
  {
    id: "vioma",
    period: "2018–2025",
    headline: "Vioma Motors: Co-Founded and Delivered an ARAI-Certified Electric Vehicle Platform",
    impact: "Directed a multi-disciplinary engineering organization from initial venture capital backing to total type-approval under India's demanding ARAI homologation safety and compliance parameters—a landmark regulatory milestone cleared by fewer than a handful of domestic EV hardware startups.",
    context: "Served as Co-Founder & CTO of Vioma Motors, owning full vehicle system architecture, mechanical frame stress configurations, high-voltage battery management systems (BMS), custom drivetrain integration, and comprehensive DFMEA/PFMEA risk-mitigation blueprints across a seven-year deployment lifecycle.",
  },
  {
    id: "aeroframe",
    period: "2023–Present",
    headline: "AEROFRAME Design Solutions: Establishing India's Structural IP Supply House for Drones",
    impact: "Pioneered a specialized B2B structural IP design house and component supply venture modeled on Tier-1 global aerospace providers (e.g., RUAG, Spirit AeroSystems), deploying a high-margin commercial strategy that retains design ownership via structural data packages.",
    context: "Engineered a deep patent pipeline featuring fatigue-optimized composite structures, thermally isolated composite battery bays, and frequency-tuned arm cross-sections while implementing strict interface control document (ICD) configurations for civil, commercial, and agricultural UAV lines.",
  },
  {
    id: "packaging-automation",
    period: "2021–Present",
    headline: "(Packaging and Factory Automation giant): Chief Engineer guiding Industrial Packaging Safety & Automation",
    impact: "Assumed complete technical authority over the engineering division, successfully modernizing system-level architectures, process safety, and manufacturing pipelines for high-throughput, heavy-duty industrial automation lines.",
    context: "Enforced rigorous international electromechanical safety standards, established complete bill of materials (BOM) management systems, and directed cross-functional hardware/software delivery to prevent line runtime failures.",
  },
  {
    id: "pipei",
    period: "2024–Present",
    headline: "PI'PEI Platform: Architected Full-Stack Enterprise Multi-Tenant Document Intelligence System",
    impact: "Designed and mapped an end-to-end cloud platform capable of processing massive volumes of structured corporate documentation, outputting a complete 9-phase architecture specification and production deployment blueprint.",
    context: "Constructed the system utilizing Next.js, FastAPI, Celery/Redis backend queues, and advanced multimodal models (LayoutLMv3, Donut); proactively audited and resolved deep infrastructure vulnerabilities including cross-site request forgery (CSRF) gaps, asynchronous race conditions, and dual-auth session binding exploits.",
  },
];

export const projects = [
  {
    id: "aeroframe",
    name: "AEROFRAME UAV Structural IP",
    type: "Active Venture",
    category: "Hardware",
    objective: "To resolve a critical systemic bottleneck within the domestic UAV market by supplying standardized structural carbon-composite assemblies accompanied by certified engineering data packages.",
    role: "Founder & Principal Systems Architect. Utilizing first-principles composite mechanics, CAD structural modeling, classical laminate theory calculations, frequency tuning simulations, and rigorous B2B market validation setups.",
    status: "Active commercialization phase. Core pipeline includes 3 distinct inventions undergoing patent protection, optimized commercial models established, and B2B engagement maps deployed across agricultural and logistics operations.",
    image: "/images/aeroframe.jpg",
    tags: ["Composite Design", "ICD Config", "Patent Pipeline", "B2B SaaS"],
  },
  {
    id: "vioma-ev",
    name: "Vioma Motors EV Powertrain",
    type: "Past Venture",
    category: "Hardware",
    objective: "To engineer, test, and type-certify an indigenous electric vehicle powertrain platform built to withstand demanding physical operating conditions.",
    role: "Co-Founder & Chief Technology Officer. Directed mechanical, structural, embedded firmware, and testing teams. Handled SolidWorks design, battery thermal simulation, CAN bus data analysis, firmware logic, and AIS-156 safety compliance setups.",
    status: "Concluded successfully. Full government ARAI type-approval and vehicle homologation achieved.",
    image: "/images/ev-powertrain.jpg",
    tags: ["BMS", "Drivetrain", "ARAI", "CAN Bus", "Thermal Sim"],
  },
  {
    id: "astra-lm",
    name: "Project ASTRA-LM Loitering Munition",
    type: "Active Build",
    category: "Software/AI",
    objective: "To provide aerospace defense decision-makers and defense investors with a comprehensive, multi-dimensional modeling engine to assess programmatic and fiscal feasibility.",
    role: "Sole Architect. Programmed utilizing Python, openpyxl scripts, and complex dependency modeling logic. The engine generates a massive 30-sheet structured workbook tracking technical engineering specifications alongside financial lifecycle metrics.",
    status: "Version 1.3 architecture complete. Development roadmap focused on migrating static calculation inputs into highly dynamic live formula nodes.",
    image: "/images/aerofacility.jpg",
    tags: ["Python", "openpyxl", "Financial Modeling", "Defense"],
  },
  {
    id: "pipei",
    name: "PI'PEI Document Intelligence (pipei.app)",
    type: "Active Build",
    category: "Software/AI",
    objective: "To deliver an enterprise-grade multi-tenant web application that utilizes artificial intelligence to read, interpret, categorize, and securely route complicated tabular data from financial and engineering documents.",
    role: "Full-Stack AI Developer. Implementing Next.js UI routing deployed via Vercel, a high-frequency FastAPI backend hosted on Render, Celery distributed tasks, Redis memory store, and PostgreSQL relational structures.",
    status: "Active deployment and hardening. Core authentication protocols stabilized via Auth0 integrations; currently optimizing Server-Sent Events (SSE) auth states and debugging SQLAlchemy session persistence scopes.",
    image: "/images/pipei-ai.jpg",
    tags: ["Next.js", "FastAPI", "LayoutLMv3", "Celery", "Redis"],
  },
  {
    id: "motorcycle",
    name: "Electric Adventure Touring Motorcycle",
    type: "Personal Build",
    category: "Hardware",
    objective: "Translating extensive commercial EV powertrain breakthroughs into a custom, highly rugged electric motorcycle tailored specifically for extreme off-road adventure touring.",
    role: "Lead Systems Engineer. Constructing a heavy-duty powertrain featuring a unique 4-speed manual gearbox, modular high-density battery placement configurations, and custom mechanical integrations onto a modified Royal Enfield Classic 350 Reborn 2022 chassis.",
    status: "Active prototype assembly phase. Engineering validation loops focused on structural center-of-mass balancing, powertrain matching calculations, and custom thermal heat-sinking.",
    image: "/images/motorcycle.jpg",
    tags: ["4-Speed Gearbox", "Battery Config", "Thermal Mgmt", "CAD"],
  },
  {
    id: "defect-detection",
    name: "Gear Defect Detection System",
    type: "Active Build",
    category: "Software/AI",
    objective: "Accelerated product quality verification cycles by developing an automated computer vision inspection framework backed by client-ready case studies and rigorous labeling specifications.",
    role: "Integrated a YOLOv8 real-time object detection engine with a Retrieval-Augmented Generation (RAG) inspection protocol, generating automatic, highly descriptive visual inspection PDFs via custom Python documentation packages.",
    status: "Production-ready. Client case studies deployed with rigorous labeling specifications and automated PDF report generation.",
    image: "/images/hardware-materials.jpg",
    tags: ["YOLOv8", "RAG/FAISS", "Computer Vision", "Python"],
  },
];

export const techStack = {
  coreEngineering: [
    { skill: "Composite Structural Design", layman: "Lightweight carbon/glass fiber components" },
    { skill: "Fatigue & Fracture Analysis", layman: "Predicting structural longevity under stress" },
    { skill: "DFMEA / PFMEA Lifecycle Mapping", layman: "Systematic risk analysis preventing failures" },
    { skill: "EV Drivetrain & BMS Architecture", layman: "Electric motor and battery safety systems" },
    { skill: "BOM & Lifecycle Tracing Management", layman: "Complete parts list management" },
    { skill: "ICD-Driven Configuration Management", layman: "Sub-system connection definitions" },
    { skill: "PCB Schematic & Hardware Board Design", layman: "Physical circuit board blueprints" },
  ],
  softwareAI: [
    { skill: "Agentic LLM Workflows", layman: "Autonomous multi-agent AI orchestration" },
    { skill: "YOLOv8 & Computer Vision Pipelines", layman: "Real-time AI object detection" },
    { skill: "FAISS / RAG Architectures", layman: "AI-powered knowledge retrieval" },
    { skill: "LayoutLMv3 & Donut Models", layman: "Multimodal document AI reading" },
    { skill: "FastAPI & Next.js Frameworks", layman: "High-performance web frameworks" },
    { skill: "Celery Worker Ecosystems & Redis", layman: "Async background computing" },
    { skill: "PostgreSQL Database Architecture", layman: "Relational data storage systems" },
    { skill: "VBA / Python openpyxl Automation", layman: "Programmatic Excel compilation" },
  ],
  regulatory: [
    { skill: "ARAI Homologation Protocols", layman: "Indian vehicle testing & approval" },
    { skill: "IEC 13849 Safety Frameworks", layman: "Industrial machine safety standards" },
    { skill: "UL 61010-1 & IEC 62368-1 Compliance", layman: "Global hardware safety standards" },
    { skill: "Patent Drafting & Defensive IP Strategy", layman: "Protecting inventions legally" },
  ],
};

export const redThread = [
  {
    id: "convoy",
    title: "Large-Scale Group Expedition Logistics",
    subtitle: "Convoy Operations Director",
    details: "Served as a logistics coordinator at a motor cycling club. Commanded and executed complex motorcycle convoy operations across the subcontinent, leading a 30-person group expedition through Ratnagiri and Ganpati Phule. Handled precise route scouting, multi-vehicle communication arrays, strict speed-envelope maintenance, emergency roadside repair infrastructure, and hospitality supply chains.",
    skills: ["Risk Mitigation", "Contingency Planning", "Group Leadership", "Operations Mgmt"],
    icon: "Route",
  },
  {
    id: "philanthropy",
    title: "Philanthropic Supply Chain Operations",
    subtitle: "Ride for Good — Girija Foundation",
    details: "Orchestrated the 'Ride for Good' humanitarian campaign for the Girija Foundation for the Elderly & Children. Managed the underlying logistics network to source and distribute physical relief items while building transparent digital bookkeeping ledgers to track and allocate cash contributions.",
    skills: ["Transparent Tracking", "Financial Bookkeeping", "Deployment Execution"],
    icon: "Heart",
  },
  {
    id: "isro",
    title: "Aerospace Engineering Foundations at ISRO VSSC",
    subtitle: "Vikram Sarabhai Space Centre",
    details: "Contributed to launch vehicle development initiatives as a student engineer at India's premier space facility, the Vikram Sarabhai Space Centre (VSSC). This early exposure instilled a deep-seated commitment to extreme precision, structural stress verification loops, and detailed interface control documents.",
    skills: ["High-Stakes Engineering", "Tolerance Budgeting", "Institutional Compliance"],
    icon: "Rocket",
  },
  {
    id: "discipline",
    title: "High-Bandwidth Operational Performance",
    subtitle: "Physical & Mental Discipline Systems",
    details: "Maintains an active physical training regimen (gym sessions 3x per week) alongside weekly off-road trek navigation with canine companions (Loki, an 11-year-old Bhutia dog, and Rossi, a 1.5-year-old German Shepherd). This structural discipline directly translates into an elite executive capacity to handle diverse parallel responsibilities.",
    skills: ["Parallel Task Tracking", "Physical Resilience", "Mental Clarity"],
    icon: "Mountain",
  },
];
