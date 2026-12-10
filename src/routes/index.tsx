import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X, ArrowUpRight, Copy, Check } from "lucide-react";
import {
  certs,
  education,
  experience,
  profile,
  projects,
  skills,
  type Project,
} from "@/data/profile";

export const Route = createFileRoute("/")({ component: Home });

const nav = [
  { href: "#work", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

const RESUME_HREF = "/Eze_Ebuka_cv.pdf";

function Home() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<Project | null>(null);
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  }

  return (
    <div className="min-h-screen bg-paper text-ink">
      <header className="sticky top-0 z-30 border-b border-line bg-paper/90 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-3">
          <a href="#top" className="font-serif text-lg tracking-tight">
            {profile.name}
          </a>
          <nav className="hidden gap-7 text-sm text-muted md:flex">
            {nav.map((item) => (
              <a key={item.href} href={item.href} className="hover:text-ink">
                {item.label}
              </a>
            ))}
          </nav>
          <a
            href="#contact"
            className="hidden rounded-full bg-ink px-4 py-2 text-sm text-paper md:inline-block"
          >
            Hire me
          </a>
          <button
            type="button"
            className="grid size-11 place-items-center rounded-full border border-line md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
        {open ? (
          <nav className="flex flex-col gap-1 border-t border-line px-5 py-3 md:hidden">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="py-3 text-base"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </nav>
        ) : null}
      </header>

      <main id="top">
        <section className="mx-auto max-w-5xl px-5 pb-16 pt-14 md:pt-24">
          <p className="text-sm tracking-wide text-brass">
            {profile.location} · {profile.role}
          </p>
          <h1 className="mt-4 max-w-3xl font-serif text-5xl leading-tight tracking-tight md:text-7xl">
            Systems that stay up after the demo.
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-muted">{profile.summary}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={RESUME_HREF}
              download="Eze_Ebuka_Emmanuel_CV.pdf"
              className="rounded-full bg-ink px-5 py-3 text-sm text-paper"
            >
              Download resume
            </a>
            <a
              href="#work"
              className="rounded-full border border-line bg-paper-deep px-5 py-3 text-sm"
            >
              View projects
            </a>
          </div>
          <dl className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-4">
            {[
              ["Focus", "Backend & DevOps"],
              ["Primary stack", "Java · Spring"],
              ["Ship path", "Docker · K8s · CI"],
              ["Certified", "Oracle OCA & OCP"],
            ].map(([k, v]) => (
              <div key={k} className="bg-paper px-4 py-5">
                <dt className="text-xs uppercase tracking-wider text-muted">{k}</dt>
                <dd className="mt-1 text-sm font-medium">{v}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="work" className="border-t border-line">
          <div className="mx-auto max-w-5xl px-5 py-16">
            <div className="flex items-end justify-between gap-4">
              <h2 className="font-serif text-4xl tracking-tight">Selected work</h2>
              <p className="hidden text-sm text-muted sm:block">
                Three systems, written as decisions — not feature lists.
              </p>
            </div>
            <ul className="mt-8 divide-y divide-line border-y border-line">
              {projects.map((project, index) => (
                <li key={project.id}>
                  <button
                    type="button"
                    onClick={() => setActive(project)}
                    className="group grid w-full gap-3 py-7 text-left md:grid-cols-[4rem_1fr_auto] md:items-start md:gap-6"
                  >
                    <span className="font-serif text-brass">0{index + 1}</span>
                    <span>
                      <span className="block font-serif text-2xl tracking-tight group-hover:text-brass">
                        {project.title}
                      </span>
                      <span className="mt-2 block max-w-xl text-sm text-muted">
                        {project.blurb}
                      </span>
                      <span className="mt-3 flex flex-wrap gap-2">
                        {project.stack.map((item) => (
                          <span
                            key={item}
                            className="rounded-full bg-paper-deep px-2.5 py-1 text-xs text-ink"
                          >
                            {item}
                          </span>
                        ))}
                      </span>
                    </span>
                    <span className="inline-flex items-center gap-1 text-sm text-muted">
                      Case study
                      <ArrowUpRight className="size-4" />
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="experience" className="border-t border-line bg-paper-deep">
          <div className="mx-auto max-w-5xl px-5 py-16">
            <h2 className="font-serif text-4xl tracking-tight">Experience</h2>
            <ol className="mt-10 space-y-12">
              {experience.map((job) => (
                <li key={job.org + job.dates} className="grid gap-3 md:grid-cols-[14rem_1fr]">
                  <div>
                    <p className="text-sm text-brass">{job.dates}</p>
                    <p className="mt-1 text-sm text-muted">{job.place}</p>
                  </div>
                  <div>
                    <h3 className="font-serif text-2xl tracking-tight">{job.role}</h3>
                    <p className="text-sm text-muted">{job.org}</p>
                    <ul className="mt-4 space-y-3 text-sm leading-relaxed">
                      {job.points.map((point) => (
                        <li key={point} className="border-l-2 border-line pl-4">
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              ))}
            </ol>
            <div className="mt-12 border-t border-line pt-8">
              <p className="text-xs uppercase tracking-wider text-muted">Education</p>
              <p className="mt-2 font-serif text-2xl">{education.credential}</p>
              <p className="text-sm text-muted">
                {education.school} · {education.place} · {education.dates}
              </p>
            </div>
          </div>
        </section>

        <section id="skills" className="border-t border-line">
          <div className="mx-auto max-w-5xl px-5 py-16">
            <h2 className="font-serif text-4xl tracking-tight">Skills</h2>
            <div className="mt-8 grid gap-8 sm:grid-cols-2">
              {skills.map((group) => (
                <div key={group.group}>
                  <h3 className="text-xs uppercase tracking-wider text-muted">
                    {group.group}
                  </h3>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-full border border-line px-3 py-1.5 text-sm"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className="mt-12">
              <h3 className="text-xs uppercase tracking-wider text-muted">
                Certifications
              </h3>
              <ul className="mt-4 space-y-2 text-sm">
                {certs.map((cert) => (
                  <li key={cert} className="border-b border-line py-2">
                    {cert}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id="contact" className="border-t border-line bg-ink text-paper">
          <div className="mx-auto max-w-5xl px-5 py-16">
            <p className="text-sm text-brass-soft">Open to software, backend, and DevOps roles</p>
            <h2 className="mt-3 max-w-xl font-serif text-4xl tracking-tight md:text-5xl">
              If the work is backend or the path that ships it, write.
            </h2>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${profile.email}`}
                className="rounded-full bg-paper px-5 py-3 text-sm text-ink"
              >
                {profile.email}
              </a>
              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex items-center gap-2 rounded-full border border-line/40 px-5 py-3 text-sm"
              >
                {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
                {copied ? "Copied" : "Copy email"}
              </button>
              <a href={`tel:+2347014148472`} className="px-2 py-3 text-sm text-paper/80">
                {profile.phone}
              </a>
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm">
              {profile.links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 underline decoration-brass underline-offset-4"
                  >
                    {link.label}
                    <ArrowUpRight className="size-4" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <footer className="border-t border-line px-5 py-6 text-center text-xs text-muted">
        {profile.name} · {profile.location}
      </footer>

      {active ? (
        <div className="fixed inset-0 z-40 flex justify-end bg-ink/40" role="presentation">
          <button
            type="button"
            aria-label="Close case study"
            className="absolute inset-0 cursor-default"
            onClick={() => setActive(null)}
          />
          <article className="relative z-10 h-full w-full overflow-y-auto bg-paper p-6 shadow-2xl sm:max-w-lg sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <p className="text-xs uppercase tracking-wider text-brass">Case study</p>
              <button
                type="button"
                onClick={() => setActive(null)}
                className="grid size-11 place-items-center rounded-full border border-line"
                aria-label="Close"
              >
                <X className="size-5" />
              </button>
            </div>
            <h3 className="mt-4 font-serif text-3xl tracking-tight">{active.title}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {active.stack.map((item) => (
                <li
                  key={item}
                  className="rounded-full bg-paper-deep px-2.5 py-1 text-xs"
                >
                  {item}
                </li>
              ))}
            </ul>
            <h4 className="mt-8 text-xs uppercase tracking-wider text-muted">Problem</h4>
            <p className="mt-2 text-sm leading-relaxed">{active.problem}</p>
            <h4 className="mt-6 text-xs uppercase tracking-wider text-muted">Approach</h4>
            <ul className="mt-2 space-y-3 text-sm leading-relaxed">
              {active.approach.map((line) => (
                <li key={line} className="border-l-2 border-brass pl-4">
                  {line}
                </li>
              ))}
            </ul>
            <h4 className="mt-6 text-xs uppercase tracking-wider text-muted">What shipped</h4>
            <p className="mt-2 text-sm leading-relaxed">{active.outcome}</p>
          </article>
        </div>
      ) : null}
    </div>
  );
}
