export const profile = {
  name: "Eze Ebuka Emmanuel",
  short: "Ebuka Emmanuel",
  role: "Software Engineer",
  location: "Lagos, Nigeria",
  email: "wonderfulebuka@gmail.com",
  phone: "+234 701 414 8472",
  links: [
    { label: "LinkedIn", href: "https://linkedin.com/in/ebuka-eze" },
    { label: "GitHub", href: "https://github.com/ebukaha" },
    { label: "Docker Hub", href: "https://hub.docker.com/u/ebukaha" },
  ],
  summary:
    "I design and ship server-side systems in Java and Spring Boot — secure APIs, authentication, and Kafka-driven workflows over PostgreSQL — then run them through Docker, Kubernetes, and GitHub Actions. I also work the delivery side: Linux, SSH, and Ansible, and I am still getting sharper there. Equally at home in Node.js. Open to backend and DevOps roles where clean architecture and reliable releases matter.",
};

export const skills = [
  {
    group: "Languages",
    items: ["Java", "JavaScript", "SQL", "Dart", "HTML", "CSS"],
  },
  {
    group: "Frameworks",
    items: [
      "Spring Boot",
      "Spring Security",
      "Spring Batch",
      "Node.js",
      "Express.js",
      "Flutter",
      "Bootstrap",
    ],
  },
  {
    group: "Data",
    items: ["PostgreSQL", "MySQL", "MongoDB", "NeonDB"],
  },
  {
    group: "DevOps",
    items: [
      "Docker",
      "Docker Compose",
      "Kubernetes",
      "Ansible",
      "SSH",
      "Linux",
      "GitHub Actions",
      "AWS",
      "Git",
    ],
  },
  {
    group: "Architecture",
    items: [
      "REST APIs",
      "Microservices",
      "API Gateway",
      "Service discovery",
      "Kafka",
      "JWT",
      "Load balancing",
      "Agile / Scrum",
    ],
  },
];

export const experience = [
  {
    role: "Software Engineer",
    org: "Syssoft Consultants",
    place: "Lagos",
    dates: "Apr 2026 — Present",
    points: [
      "Migrated paper financial records into a church management system as a controlled batch, preserving the history the new product had to start from.",
      "Verified and reconciled historical transactions so the ledger in the system matched the source records.",
      "Supported testing, troubleshooting, deployment, and user onboarding so the team could adopt the system without a fragile handoff.",
    ],
  },
  {
    role: "Backend Software Engineer",
    org: "Freelance",
    place: "Lagos",
    dates: "Sep 2025 — Dec 2025",
    points: [
      "Designed microservice components in Spring Boot and Node.js — API gateway, authentication, and load-balanced service instances — backed by PostgreSQL.",
      "Containerized applications with Docker and Docker Compose so client teams stopped losing days to environment drift.",
      "Deployed workloads to Kubernetes with Deployments and Services: YAML manifests, replica scaling, and external exposure.",
      "Replaced manual releases with GitHub Actions pipelines integrated with AWS, and published images to Docker Hub with setup documentation.",
    ],
  },
  {
    role: "Software Engineer Intern",
    org: "Bluechip Technologies",
    place: "Lagos",
    dates: "Jan 2024 — Jun 2024",
    points: [
      "Built and maintained enterprise Java and Spring Boot applications inside a cross-functional engineering team.",
      "Implemented authentication, Apache Kafka queues, and service discovery to make inter-service communication more reliable.",
      "Wrote internal technical documentation that shortened onboarding, and used code review and Agile feedback to raise consistency.",
    ],
  },
];

export const education = {
  school: "Babcock University",
  credential: "B.Sc. Software Engineering",
  place: "Ilishan-Remo, Nigeria",
  dates: "2021 — 2025",
};

export const certs = [
  "Oracle Certified Associate & Professional, Java SE 8 (OCA & OCP)",
  "Oracle Database 12c: Fundamentals & Administration Workshop",
  "CompTIA A+ (Core 1 & Core 2)",
  "Fundamentals of Computer Security",
  "EF SET English — C1 Advanced",
];

export type Project = {
  id: string;
  title: string;
  stack: string[];
  blurb: string;
  problem: string;
  approach: string[];
  outcome: string;
};

export const projects: Project[] = [
  {
    id: "attendance",
    title: "Attendance Monitoring System",
    stack: ["Java", "Spring Boot", "PostgreSQL", "Docker", "GitHub Actions"],
    blurb:
      "A role-aware REST API for recording, querying, and reporting attendance — packaged so it ships the same way every time.",
    problem:
      "Attendance lived in ad-hoc records. The product needed a single API that different roles could trust, plus a release path that did not depend on a manual server setup.",
    approach: [
      "Modeled attendance as queryable records behind a Spring Boot REST API, with role-based access so reporting and recording were not the same privilege.",
      "Persisted to PostgreSQL and containerized the service so local and deployed environments matched.",
      "Wired GitHub Actions to build, test, and publish the image, turning release into a pipeline instead of a checklist.",
    ],
    outcome:
      "A deployable attendance service with access control and an automated path from commit to published image.",
  },
  {
    id: "plagiarism",
    title: "Plagiarism Index Estimator",
    stack: ["Java", "Spring Batch", "PostgreSQL", "HTML", "Bootstrap"],
    blurb:
      "Bulk classroom submissions scored for pairwise similarity, then surfaced for a lecturer to review — not auto-accused.",
    problem:
      "Checking a class of assignments by hand does not scale, and a naive similarity number without review context is easy to misuse.",
    approach: [
      "Ran bulk submissions through Spring Batch jobs so scoring stayed a repeatable batch process, not a one-off script.",
      "Computed pairwise similarity and flagged likely duplication rather than rendering a verdict.",
      "Presented results in a Bootstrap dashboard so a lecturer could inspect the signal before acting on it.",
    ],
    outcome:
      "A review tool that turns a pile of submissions into ranked similarity signals a human still owns.",
  },
  {
    id: "users",
    title: "User Management System",
    stack: ["Spring Boot", "Spring Security", "PostgreSQL", "JWT"],
    blurb:
      "Registration, login, and role-based authorization with documented CRUD, validation, and one place for errors.",
    problem:
      "Auth scattered across controllers becomes inconsistent: weak validation, uneven error shapes, and roles that only exist in comments.",
    approach: [
      "Put registration and login behind Spring Security, issuing JWTs so subsequent calls carry a verifiable identity.",
      "Mapped roles onto authorization rules instead of per-endpoint ad-hoc checks.",
      "Exposed documented CRUD with request validation and centralized exception handling so clients see a stable contract.",
    ],
    outcome:
      "A security boundary other services can sit behind: identity, roles, and predictable API errors.",
  },
];
