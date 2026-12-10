import { i as __toESM } from "../_runtime.mjs";
import { K as require_react, b as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as Check, i as Copy, o as ArrowUpRight, r as Menu, t as X } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-DFVfB9CQ.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var profile = {
	name: "Eze Ebuka Emmanuel",
	short: "Ebuka Emmanuel",
	role: "Software Engineer",
	location: "Lagos, Nigeria",
	email: "wonderfulebuka@gmail.com",
	phone: "+234 701 414 8472",
	links: [
		{
			label: "LinkedIn",
			href: "https://linkedin.com/in/ebuka-eze"
		},
		{
			label: "GitHub",
			href: "https://github.com/ebukaha"
		},
		{
			label: "Docker Hub",
			href: "https://hub.docker.com/u/ebukaha"
		}
	],
	summary: "I design and ship server-side systems in Java and Spring Boot — secure APIs, authentication, and Kafka-driven workflows over PostgreSQL — then run them through Docker, Kubernetes, and GitHub Actions. I also work the delivery side: Linux, SSH, and Ansible, and I am still getting sharper there. Equally at home in Node.js. Open to backend and DevOps roles where clean architecture and reliable releases matter."
};
var skills = [
	{
		group: "Languages",
		items: [
			"Java",
			"JavaScript",
			"SQL",
			"Dart",
			"HTML",
			"CSS"
		]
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
			"Bootstrap"
		]
	},
	{
		group: "Data",
		items: [
			"PostgreSQL",
			"MySQL",
			"MongoDB",
			"NeonDB"
		]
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
			"Git"
		]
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
			"Agile / Scrum"
		]
	}
];
var experience = [
	{
		role: "Software Engineer",
		org: "Syssoft Consultants",
		place: "Lagos",
		dates: "Apr 2026 — Present",
		points: [
			"Migrated paper financial records into a church management system as a controlled batch, preserving the history the new product had to start from.",
			"Verified and reconciled historical transactions so the ledger in the system matched the source records.",
			"Supported testing, troubleshooting, deployment, and user onboarding so the team could adopt the system without a fragile handoff."
		]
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
			"Replaced manual releases with GitHub Actions pipelines integrated with AWS, and published images to Docker Hub with setup documentation."
		]
	},
	{
		role: "Software Engineer Intern",
		org: "Bluechip Technologies",
		place: "Lagos",
		dates: "Jan 2024 — Jun 2024",
		points: [
			"Built and maintained enterprise Java and Spring Boot applications inside a cross-functional engineering team.",
			"Implemented authentication, Apache Kafka queues, and service discovery to make inter-service communication more reliable.",
			"Wrote internal technical documentation that shortened onboarding, and used code review and Agile feedback to raise consistency."
		]
	}
];
var education = {
	school: "Babcock University",
	credential: "B.Sc. Software Engineering",
	place: "Ilishan-Remo, Nigeria",
	dates: "2021 — 2025"
};
var certs = [
	"Oracle Certified Associate & Professional, Java SE 8 (OCA & OCP)",
	"Oracle Database 12c: Fundamentals & Administration Workshop",
	"CompTIA A+ (Core 1 & Core 2)",
	"Fundamentals of Computer Security",
	"EF SET English — C1 Advanced"
];
var projects = [
	{
		id: "attendance",
		title: "Attendance Monitoring System",
		stack: [
			"Java",
			"Spring Boot",
			"PostgreSQL",
			"Docker",
			"GitHub Actions"
		],
		blurb: "A role-aware REST API for recording, querying, and reporting attendance — packaged so it ships the same way every time.",
		problem: "Attendance lived in ad-hoc records. The product needed a single API that different roles could trust, plus a release path that did not depend on a manual server setup.",
		approach: [
			"Modeled attendance as queryable records behind a Spring Boot REST API, with role-based access so reporting and recording were not the same privilege.",
			"Persisted to PostgreSQL and containerized the service so local and deployed environments matched.",
			"Wired GitHub Actions to build, test, and publish the image, turning release into a pipeline instead of a checklist."
		],
		outcome: "A deployable attendance service with access control and an automated path from commit to published image."
	},
	{
		id: "plagiarism",
		title: "Plagiarism Index Estimator",
		stack: [
			"Java",
			"Spring Batch",
			"PostgreSQL",
			"HTML",
			"Bootstrap"
		],
		blurb: "Bulk classroom submissions scored for pairwise similarity, then surfaced for a lecturer to review — not auto-accused.",
		problem: "Checking a class of assignments by hand does not scale, and a naive similarity number without review context is easy to misuse.",
		approach: [
			"Ran bulk submissions through Spring Batch jobs so scoring stayed a repeatable batch process, not a one-off script.",
			"Computed pairwise similarity and flagged likely duplication rather than rendering a verdict.",
			"Presented results in a Bootstrap dashboard so a lecturer could inspect the signal before acting on it."
		],
		outcome: "A review tool that turns a pile of submissions into ranked similarity signals a human still owns."
	},
	{
		id: "users",
		title: "User Management System",
		stack: [
			"Spring Boot",
			"Spring Security",
			"PostgreSQL",
			"JWT"
		],
		blurb: "Registration, login, and role-based authorization with documented CRUD, validation, and one place for errors.",
		problem: "Auth scattered across controllers becomes inconsistent: weak validation, uneven error shapes, and roles that only exist in comments.",
		approach: [
			"Put registration and login behind Spring Security, issuing JWTs so subsequent calls carry a verifiable identity.",
			"Mapped roles onto authorization rules instead of per-endpoint ad-hoc checks.",
			"Exposed documented CRUD with request validation and centralized exception handling so clients see a stable contract."
		],
		outcome: "A security boundary other services can sit behind: identity, roles, and predictable API errors."
	}
];
var nav = [
	{
		href: "#work",
		label: "Work"
	},
	{
		href: "#experience",
		label: "Experience"
	},
	{
		href: "#skills",
		label: "Skills"
	},
	{
		href: "#contact",
		label: "Contact"
	}
];
function Home() {
	const [open, setOpen] = (0, import_react.useState)(false);
	const [active, setActive] = (0, import_react.useState)(null);
	const [copied, setCopied] = (0, import_react.useState)(false);
	async function copyEmail() {
		try {
			await navigator.clipboard.writeText(profile.email);
			setCopied(true);
			window.setTimeout(() => setCopied(false), 1800);
		} catch {
			window.location.href = `mailto:${profile.email}`;
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-paper text-ink",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "sticky top-0 z-30 border-b border-line bg-paper/90 backdrop-blur",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex max-w-5xl items-center justify-between px-5 py-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "#top",
							className: "font-serif text-lg tracking-tight",
							children: "Ebuka"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
							className: "hidden gap-7 text-sm text-muted md:flex",
							children: nav.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: item.href,
								className: "hover:text-ink",
								children: item.label
							}, item.href))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "#contact",
							className: "hidden rounded-full bg-ink px-4 py-2 text-sm text-paper md:inline-block",
							children: "Hire me"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "grid size-11 place-items-center rounded-full border border-line md:hidden",
							"aria-label": open ? "Close menu" : "Open menu",
							onClick: () => setOpen((v) => !v),
							children: open ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, { className: "size-5" })
						})
					]
				}), open ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
					className: "flex flex-col gap-1 border-t border-line px-5 py-3 md:hidden",
					children: nav.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: item.href,
						className: "py-3 text-base",
						onClick: () => setOpen(false),
						children: item.label
					}, item.href))
				}) : null]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				id: "top",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "mx-auto max-w-5xl px-5 pb-16 pt-14 md:pt-24",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-sm tracking-wide text-brass",
								children: [
									profile.location,
									" · ",
									profile.role
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "mt-4 max-w-3xl font-serif text-5xl leading-tight tracking-tight md:text-7xl",
								children: "Systems that stay up after the demo."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-6 max-w-2xl text-lg text-muted",
								children: profile.summary
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-8 flex flex-wrap gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "#work",
									className: "rounded-full bg-ink px-5 py-3 text-sm text-paper",
									children: "Selected work"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: `mailto:${profile.email}`,
									className: "rounded-full border border-line bg-paper-deep px-5 py-3 text-sm",
									children: profile.email
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
								className: "mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-4",
								children: [
									["Focus", "Backend & DevOps"],
									["Primary stack", "Java · Spring"],
									["Ship path", "Docker · K8s · CI"],
									["Certified", "Oracle OCA & OCP"]
								].map(([k, v]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "bg-paper px-4 py-5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
										className: "text-xs uppercase tracking-wider text-muted",
										children: k
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
										className: "mt-1 text-sm font-medium",
										children: v
									})]
								}, k))
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						id: "work",
						className: "border-t border-line",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mx-auto max-w-5xl px-5 py-16",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-end justify-between gap-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-serif text-4xl tracking-tight",
									children: "Selected work"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "hidden text-sm text-muted sm:block",
									children: "Three systems, written as decisions — not feature lists."
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "mt-8 divide-y divide-line border-y border-line",
								children: projects.map((project, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setActive(project),
									className: "group grid w-full gap-3 py-7 text-left md:grid-cols-[4rem_1fr_auto] md:items-start md:gap-6",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-serif text-brass",
											children: ["0", index + 1]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "block font-serif text-2xl tracking-tight group-hover:text-brass",
												children: project.title
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "mt-2 block max-w-xl text-sm text-muted",
												children: project.blurb
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "mt-3 flex flex-wrap gap-2",
												children: project.stack.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "rounded-full bg-paper-deep px-2.5 py-1 text-xs text-ink",
													children: item
												}, item))
											})
										] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "inline-flex items-center gap-1 text-sm text-muted",
											children: ["Case study", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "size-4" })]
										})
									]
								}) }, project.id))
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						id: "experience",
						className: "border-t border-line bg-paper-deep",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mx-auto max-w-5xl px-5 py-16",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-serif text-4xl tracking-tight",
									children: "Experience"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
									className: "mt-10 space-y-12",
									children: experience.map((job) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
										className: "grid gap-3 md:grid-cols-[14rem_1fr]",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm text-brass",
											children: job.dates
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-1 text-sm text-muted",
											children: job.place
										})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
												className: "font-serif text-2xl tracking-tight",
												children: job.role
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-sm text-muted",
												children: job.org
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
												className: "mt-4 space-y-3 text-sm leading-relaxed",
												children: job.points.map((point) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
													className: "border-l-2 border-line pl-4",
													children: point
												}, point))
											})
										] })]
									}, job.org + job.dates))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-12 border-t border-line pt-8",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs uppercase tracking-wider text-muted",
											children: "Education"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-2 font-serif text-2xl",
											children: education.credential
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-sm text-muted",
											children: [
												education.school,
												" · ",
												education.place,
												" · ",
												education.dates
											]
										})
									]
								})
							]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						id: "skills",
						className: "border-t border-line",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mx-auto max-w-5xl px-5 py-16",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-serif text-4xl tracking-tight",
									children: "Skills"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-8 grid gap-8 sm:grid-cols-2",
									children: skills.map((group) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "text-xs uppercase tracking-wider text-muted",
										children: group.group
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
										className: "mt-3 flex flex-wrap gap-2",
										children: group.items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
											className: "rounded-full border border-line px-3 py-1.5 text-sm",
											children: item
										}, item))
									})] }, group.group))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-12",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "text-xs uppercase tracking-wider text-muted",
										children: "Certifications"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
										className: "mt-4 space-y-2 text-sm",
										children: certs.map((cert) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
											className: "border-b border-line py-2",
											children: cert
										}, cert))
									})]
								})
							]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						id: "contact",
						className: "border-t border-line bg-ink text-paper",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mx-auto max-w-5xl px-5 py-16",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-brass-soft",
									children: "Open to software, backend, and DevOps roles"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "mt-3 max-w-xl font-serif text-4xl tracking-tight md:text-5xl",
									children: "If the work is backend or the path that ships it, write."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-8 flex flex-wrap items-center gap-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
											href: `mailto:${profile.email}`,
											className: "rounded-full bg-paper px-5 py-3 text-sm text-ink",
											children: profile.email
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: copyEmail,
											className: "inline-flex items-center gap-2 rounded-full border border-line/40 px-5 py-3 text-sm",
											children: [copied ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "size-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "size-4" }), copied ? "Copied" : "Copy email"]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
											href: `tel:+2347014148472`,
											className: "px-2 py-3 text-sm text-paper/80",
											children: profile.phone
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
									className: "mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm",
									children: profile.links.map((link) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
										href: link.href,
										target: "_blank",
										rel: "noreferrer",
										className: "inline-flex items-center gap-1 underline decoration-brass underline-offset-4",
										children: [link.label, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "size-4" })]
									}) }, link.href))
								})
							]
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
				className: "border-t border-line px-5 py-6 text-center text-xs text-muted",
				children: [
					profile.name,
					" · ",
					profile.location
				]
			}),
			active ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "fixed inset-0 z-40 flex justify-end bg-ink/40",
				role: "presentation",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					"aria-label": "Close case study",
					className: "absolute inset-0 cursor-default",
					onClick: () => setActive(null)
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "relative z-10 h-full w-full overflow-y-auto bg-paper p-6 shadow-2xl sm:max-w-lg sm:p-8",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start justify-between gap-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs uppercase tracking-wider text-brass",
								children: "Case study"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setActive(null),
								className: "grid size-11 place-items-center rounded-full border border-line",
								"aria-label": "Close",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-5" })
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "mt-4 font-serif text-3xl tracking-tight",
							children: active.title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-4 flex flex-wrap gap-2",
							children: active.stack.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
								className: "rounded-full bg-paper-deep px-2.5 py-1 text-xs",
								children: item
							}, item))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
							className: "mt-8 text-xs uppercase tracking-wider text-muted",
							children: "Problem"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm leading-relaxed",
							children: active.problem
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
							className: "mt-6 text-xs uppercase tracking-wider text-muted",
							children: "Approach"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-2 space-y-3 text-sm leading-relaxed",
							children: active.approach.map((line) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
								className: "border-l-2 border-brass pl-4",
								children: line
							}, line))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
							className: "mt-6 text-xs uppercase tracking-wider text-muted",
							children: "What shipped"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm leading-relaxed",
							children: active.outcome
						})
					]
				})]
			}) : null
		]
	});
}
//#endregion
export { Home as component };
