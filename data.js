// ============================================================
//  data.js : ALL portfolio content lives here.
//  To update the site, edit this file, commit, and push.
// ============================================================

const PROFILE = {
  name: "Seethalakshmi SMK",
  handle: "seetha",
  title: "Systems Software Engineer",
  tagline: "I build software close to the metal: operating systems, networks and distributed systems.",
  location: "Los Angeles, CA",
  email: "seethalakshmismk@gmail.com",
  phone: "(213) 574-5761",
  linkedin: "https://linkedin.com/in/seethasmk",
  github: "https://github.com/seethasmk",
  resume: "Seethalakshmi_SMK_Resume.pdf",
  photo: "profile.jpg",
  status: "open to work",
  about: [
    "I like understanding how systems work, and more importantly, how they fail. I have built core pieces of a Unix kernel in C, written multithreaded servers on raw POSIX sockets, and I am now building LogLens, a distributed log search engine in Rust, as a research assistant at USC.",
    "Before my master's at USC, I spent about 2 years at Hexaware Technologies shipping production features on a low-code platform and a test orchestration platform. I have written C++ since 2018, graded 500+ networking assignments for USC's CS353, and compete in CTFs with USC CybOrg.",
    "I'm looking for roles in systems, infrastructure, networking and low-latency engineering."
  ],
  interests: ["Competitive programming", "Bharatanatyam", "Painting", "Badminton", "Public speaking"]
};

// Scrolling ticker at the top. Add or remove items freely.
const TICKER = [
  { sym: "LOGLENS", val: "Rust", dir: "up" },
  { sym: "WEENIX", val: "C kernel", dir: "up" },
  { sym: "SOCKETS", val: "C++ TCP", dir: "up" },
  { sym: "C++", val: "since 2018", dir: "up" },
  { sym: "EHR-AUDIT", val: "RSA/JWT", dir: "up" },
  { sym: "USC", val: "MS CS 3.74", dir: "up" },
  { sym: "SRM", val: "B.Tech 9.83/10", dir: "up" },
  { sym: "STATUS", val: "open to work", dir: "dot" },
  { sym: "LOC", val: "Los Angeles", dir: "dot" }
];

// Skill "CPU bars" at the top of the htop view (0 to 100).
const SKILL_BARS = [
  { name: "Systems/OS", level: 85 },
  { name: "Networking", level: 80 },
  { name: "Distributed", level: 70 },
  { name: "Security", level: 65 },
  { name: "Backend/Web", level: 80 }
];

// LeetCode placeholder. Set show: true when you're ready.
const DSA = {
  show: false,
  solved: 316, easy: 228, medium: 84, hard: 4,
  language: "C++",
  link: "https://leetcode.com/u/seetz/",
  badges: "50 Days Badge 2026",
  patterns: ["two pointers", "sliding window", "BFS/DFS", "binary search", "linked lists", "stacks", "bit manipulation"]
};

// Projects = processes in htop. Each opens as a man page.
// state: "R" running, "S" sleeping.  cpu/mem are just for flavour.
const PROJECTS = [
  {
    cmd: "loglens", pid: 2026, state: "R", cpu: 87.4, mem: 31.2, time: "active",
    name: "loglens - distributed real-time log search and anomaly detection",
    synopsis: "Rust · distributed query execution · custom storage · BM25 · TLS · Sep 2026 to present",
    context: "Research Assistant, USC Viterbi, under Dr. Saty Raghavachary",
    description: [
      "LogLens is a distributed system for searching and analyzing logs in real time, which I proposed and am building as a research assistant under Dr. Saty Raghavachary (USC Computer Science).",
      "It is written in Rust and runs across multiple nodes. Each node has a custom storage layer for ingesting and indexing logs, and queries are executed in a distributed way across nodes, with results merged and ranked using BM25 relevance scoring.",
      "Nodes communicate over TLS-secured connections. Health checks and state-driven recovery let the cluster detect a failed node and recover without losing availability. The anomaly detection layer flags unusual log patterns so engineers can spot problems quickly instead of searching through raw logs by hand."
    ],
    design: [],
    tags: ["Rust", "Distributed Systems", "Storage", "BM25", "TLS", "Fault Recovery"],
    links: []
  },
  {
    cmd: "weenix", pid: 402, state: "S", cpu: 42.0, mem: 18.6, time: "2024",
    name: "weenix - Unix-like operating system kernel",
    synopsis: "C · x86 · threads · processes · VFS · virtual memory · Sep to Nov 2024",
    context: "USC CSCI 402 Operating Systems",
    description: [
      "Weenix is a teaching Unix-like kernel, originally developed at Brown University, that students build up piece by piece in C on x86. I implemented core kernel components on top of the starter code.",
      "Process and thread management: kernel thread creation, process creation and teardown, the process lifecycle (running, sleeping, exited, reaped) modeled as state machines, parent-child relationships with wait and exit semantics, and a scheduler run queue for context switching.",
      "Synchronization: kernel mutexes and wait queues so threads block and wake safely instead of busy-waiting.",
      "File system layer: the virtual file system interface, including path resolution that walks directory components to locate vnodes, and the system calls connecting user programs to the kernel (open, read, write, close, mkdir and related calls).",
      "Virtual memory: per-process address spaces with memory mappings and page fault handling, giving each process isolated memory."
    ],
    design: ["The source stays private under USC academic policy, so this page describes the design instead of linking to code."],
    tags: ["C", "Kernel", "Virtual Memory", "Scheduling", "Concurrency", "x86"],
    links: []
  },
  {
    cmd: "dormd", pid: 4500, state: "S", cpu: 33.5, mem: 9.1, time: "2024",
    name: "dormd - multithreaded dorm reservation server",
    synopsis: "C++ · POSIX TCP sockets · pthreads · mutex · Oct to Nov 2024",
    context: "Academic project, USC",
    description: [
      "A multi-client dorm room reservation system where students view, book, cancel and check the status of rooms over a network connection. I built the complete client-server architecture from scratch on raw POSIX TCP sockets.",
      "The server spawns a detached thread per connected client so many students can use it concurrently. Room state is shared across threads and protected with a mutex to prevent race conditions during simultaneous reservations and cancellations.",
      "Clients speak a text protocol with four commands: LIST, RESERVE, CANCEL and STATUS. Every command is validated and malformed requests get proper error responses. SIGINT handling closes all sockets cleanly, and ownership checks tied to student ID stop one student from cancelling another's booking. A Makefile builds both binaries with one command."
    ],
    design: [
      "I first prototyped parts of the protocol over UDP, then moved fully to TCP. Reservations need reliable, ordered delivery: a lost or duplicated RESERVE or CANCEL could double-book a room or leave inconsistent state, and adding retries and acknowledgments on top of UDP would have meant reinventing TCP."
    ],
    tags: ["C++", "TCP", "Sockets", "Multithreading", "Mutex"],
    links: []
  },
  {
    cmd: "ehr-auditd", pid: 531, state: "S", cpu: 38.2, mem: 14.7, time: "2025",
    name: "ehr-auditd - secure decentralized health record audit system",
    synopsis: "Flask · MongoDB · RSA-2048 · bcrypt · JWT · SHA-256 · React · Mar to Apr 2025",
    context: "USC CSCI 531 Applied Cryptography, team of 2. I built the entire backend.",
    description: [
      "A secure electronic health record platform where patients store encrypted medical data and auditors verify it has not been tampered with, with every access logged and visible to the patient.",
      "I built the entire backend, contributed parts of the React frontend, and tested the system end to end. The backend is a Flask REST API split into three blueprints (auth, patient, auditor), with token and role checks on every route, over a MongoDB Atlas schema of five collections.",
      "Sensitive medical fields are encrypted at rest with RSA-2048 using OAEP/SHA-256. Passwords are hashed with bcrypt and per-user salts. JWT tokens carry user ID, role and expiry for stateless, role-based sessions. SHA-256 reference hashes give tamper detection through a recompute-and-compare check that flags modified records in red.",
      "Least privilege throughout: patients see only their own data, auditors must self-assign and see only non-sensitive fields, and every action is timestamped and logged. The project cut manual audit time by 60% and verified integrity across 100% of patient records."
    ],
    design: [
      "Limitations: decentralization is simulated on a single database, and action logs are not yet hash-chained.",
      "Next steps: Merkle-tree hash chains, multi-node replication with consensus, CP-ABE for fine-grained access control, token revocation and 2FA."
    ],
    tags: ["Python", "Flask", "MongoDB", "RSA", "JWT", "bcrypt", "SHA-256"],
    links: []
  },
  {
    cmd: "helmet-iot", pid: 2022, state: "S", cpu: 24.9, mem: 6.3, time: "2022",
    name: "helmet-iot - smart safety helmet for miners",
    synopsis: "Arduino · Embedded C/C++ · Zigbee · ESP8266 · Adafruit IO · IFTTT · Feb to May 2022",
    context: "B.Tech final-year project, team of 2. Presented at ICREACT 2022.",
    description: [
      "A wearable smart helmet that monitors miners and construction workers in real time, built under the guidance of Dr. A. Shirly Edward (Head of ECE, SRM IST Vadapalani).",
      "The helmet's Arduino UNO reads a DHT11 temperature and humidity sensor, an MQ-2 gas sensor, a force sensor that detects whether the helmet is worn, a gyroscope and accelerometer for fall and collision detection, and an emergency panic button, and sends everything over Zigbee (IEEE 802.15.4).",
      "The control-room receiver shows each worker's status, sounds a buzzer and displays RESCUE TEAM on a fall or emergency. An ESP8266 pushes updates to a live Adafruit IO dashboard, and IFTTT sends instant phone alerts."
    ],
    design: [
      "Zigbee was chosen over Bluetooth and Wi-Fi for the helmet link because it uses low power, supports long-range multi-device relaying, and costs less."
    ],
    tags: ["Embedded C", "Arduino", "Zigbee", "IoT", "ESP8266"],
    links: []
  },
  {
    cmd: "litter-cnn", pid: 2021, state: "S", cpu: 18.0, mem: 22.4, time: "2021",
    name: "litter-cnn - marine litter classification web app",
    synopsis: "Python · Keras · VGG-16 · Flask · pandas · Aug to Nov 2021",
    context: "SRM IST, team of 2, written up as a research paper",
    description: [
      "A deep learning web app that classifies waste images and raises awareness about marine plastic pollution.",
      "I analyzed the 2019 IUCN dataset on river-borne marine plastic with pandas, NumPy, seaborn and matplotlib, showing the Philippines contributes the largest share at 56.84%, with the Pasig River as the top source.",
      "I trained a classifier on about 8,000 images across 9 waste categories using VGG-16 transfer learning in Keras. Comparing optimizers, Adam reached 80% accuracy, Adamax 51%, and Nadam failed to classify correctly. A Flask app lets users upload an image and get its category plus disposal guidance."
    ],
    design: [],
    tags: ["Python", "Keras", "VGG-16", "Flask", "Data Viz"],
    links: []
  }
];

// Experience, shown as a dmesg boot log. Newest last, like a real log.
const EXPERIENCE = [
  {
    ts: "2022.03", unit: "hexaware", msg: "premier_trainee initialized",
    role: "Premier Software Engineer Trainee", org: "Hexaware Technologies", when: "Mar 2022 to Jun 2022", where: "Chennai, India",
    points: [
      "Completed Hexaware's selective 3-month full-stack trainee program in networking, data structures and algorithms, and web development.",
      "Built a full-stack travel reservation app (React, Spring Boot, MySQL), delivering 5+ features in one 2-week sprint: search, booking, registration and login, and user management."
    ]
  },
  {
    ts: "2022.06", unit: "hexaware", msg: "role changed: associate_software_engineer (rapidx)",
    role: "Associate Software Engineer, RapidX", org: "Hexaware Technologies", when: "Jun 2022 to Mar 2023", where: "Chennai, India",
    points: [
      "Owned a large share of the React frontend for RapidX, a low-code platform that generates ready-to-run web projects from specifications.",
      "Built reusable components, responsive layouts, the login and auth flow with protected routes, and role-based access control.",
      "Built validated forms, REST API integration, pagination, and file upload and download of generated projects; managed state and routing, wrote unit tests, and fixed QA bugs.",
      "RapidX rollout in Hexaversity, Hexaware's training program, was estimated at about 40% faster development. Helped fellow new engineers ramp up on their stacks."
    ]
  },
  {
    ts: "2023.03", unit: "hexaware", msg: "promoted: software_engineer (atop)",
    role: "Software Engineer, ATOP", org: "Hexaware Technologies", when: "Mar 2023 to Sep 2023", where: "Chennai, India",
    points: [
      "Built Angular frontend features for ATOP, an enterprise platform that orchestrates UI, API and performance testing.",
      "Built plug-and-play interfaces into Agile, DevOps and CI/CD test pipelines, and a drag-and-drop upload for test assets.",
      "Working with QA and DevOps teams, the platform cut QA effort by 40 to 70%, made the QA cycle 4x faster, and stopped critical defects from reaching production."
    ]
  },
  {
    ts: "2024.01", unit: "usc", msg: "ms_cs started (scientists and engineers)",
    role: "M.S. Computer Science", org: "University of Southern California", when: "Jan 2024 to May 2026", where: "Los Angeles, CA",
    points: [
      "GPA 3.74. Operating Systems, Computer Networks, Applied Cryptography, Security Systems, Information Retrieval, Database Systems, Analysis of Algorithms, Programming Systems Design, Software Engineering.",
      "Course Grader for CS353 Introduction to Internetworking: evaluated 500+ C++ assignments."
    ]
  },
  {
    ts: "2026.09", unit: "usc_viterbi", msg: "research_assistant: loglens running",
    role: "Research Assistant", org: "USC Viterbi School of Engineering", when: "Sep 2026 to present", where: "Los Angeles, CA",
    points: [
      "Building LogLens, a distributed real-time log search and anomaly detection system in Rust."
    ]
  }
];

const EDUCATION_UG = {
  role: "B.Tech Electronics and Communication Engineering", org: "SRM Institute of Science and Technology", when: "2018 to 2022", where: "Chennai, India",
  points: [
    "CGPA 9.83/10. First Rank in SRM University Examinations (2018 and 2019), Merit Scholarship.",
    "Microprocessors and Microcontrollers, Digital System Design, VLSI, Computer Networks, Cryptography and Network Security, Probability and Stochastic Processes, Discrete Mathematics, Linear Algebra, Machine Learning."
  ]
};

// Research and writing
const RESEARCH = [
  {
    title: "AI-Driven Vulnerability Detection in Software Systems",
    where: "Research paper, USC CSCI 530 Security Systems (solo)",
    summary: "Surveys traditional detection (static and dynamic analysis, symbolic execution, fuzzing) against deep learning, graph neural networks, behavior-based zero-day detection and LLMs, covers the risks of AI-generated code, and argues for a hybrid, governed approach across the Secure SDLC."
  },
  {
    title: "IoT-Based Smart Device for Construction Workers' Well-Being",
    where: "Presented at ICREACT 2022",
    summary: "The smart safety helmet: multi-sensor monitoring, Zigbee transmission and cloud alerting for miners and construction workers."
  },
  {
    title: "Web-Based Application Development for Marine Litter Classification",
    where: "Research paper, SRM IST",
    summary: "Data visualization of marine plastic sources plus VGG-16 transfer learning for 9-class waste classification."
  },
  {
    title: "CSCI 591 Research Colloquium",
    where: "USC, Fall 2025",
    summary: "8 critical reaction papers on current research, including Microsoft's OptiGuide for real-time VM placement across Azure data centers and AI's dual role in cybersecurity."
  }
];

const SKILLS = [
  { group: "Languages", items: ["C", "C++", "Rust", "Go", "Python", "Java", "JavaScript", "TypeScript", "Bash", "x86/ARM Assembly", "Embedded C"] },
  { group: "Systems", items: ["Linux", "Unix", "Kernel dev", "Processes & threads", "Virtual memory", "System calls", "Multithreading", "POSIX sockets"] },
  { group: "Networking", items: ["TCP/IP", "UDP", "HTTP/HTTPS", "DNS", "DHCP", "BGP", "OSPF", "TLS", "Zigbee", "Wireshark", "Nmap"] },
  { group: "Infra & Distributed", items: ["Distributed queries", "Fault recovery", "Docker", "Kubernetes", "CI/CD", "AWS", "GCP", "Azure", "Git"] },
  { group: "Security", items: ["RSA", "bcrypt", "JWT", "SHA-256", "Burp Suite", "CTF"] },
  { group: "Backend & Web", items: ["Spring Boot", "Flask", "Node.js", "NestJS", "React", "Next.js", "Angular", "REST"] },
  { group: "Data & ML", items: ["MySQL", "PostgreSQL", "MongoDB", "BM25", "Keras", "pandas", "NumPy"] }
];
