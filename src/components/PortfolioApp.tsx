'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, Command, Download, MapPin, Menu, Moon, Search, Volume2, VolumeX, X } from 'lucide-react';
import { useTheme } from 'next-themes';
import { education, experience, highlights, profile, projects, repositories, resources, services, stack } from '@/data/portfolio';
import GithubContributions from './GithubContributions';

type Page = 'home' | 'gear' | 'resources' | 'consulting' | 'projects' | 'experience' | 'stack';

const navigation: { slug: Page; label: string }[] = [
  { slug: 'home', label: 'Home' },
  { slug: 'projects', label: 'Projects' },
  { slug: 'experience', label: 'Experience' },
  { slug: 'stack', label: 'Stack' },
  { slug: 'consulting', label: 'Consulting' },
  { slug: 'resources', label: 'Resources' },
  { slug: 'gear', label: 'Gear' },
];
const hrefFor = (slug: Page) => slug === 'home' ? '/' : `/${slug}`;

function External({ href, children }: { href: string; children: React.ReactNode }) {
  return <a href={href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 transition-colors hover:text-ink">{children}<ArrowUpRight size={13} /></a>;
}
function SectionTitle({ number, title, href, label = 'view all' }: { number: string; title: string; href?: string; label?: string }) {
  return <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2 border-b border-border pb-3"><h2 className="font-pixel text-lg">{number} — {title}</h2>{href && <Link href={href} className="section-num hover:text-ink">{label} →</Link>}</div>;
}
function Tags({ items }: { items: string[] }) { return <div className="flex flex-wrap gap-2">{items.map(item => <span className="tag" key={item}>{item}</span>)}</div>; }

function Header({ page }: { page: Page }) {
  const [menuOpen, setMenuOpen] = useState(false);
  return <>
    <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 flex-col border-r border-border bg-paper px-6 py-7 lg:flex">
      <Link href="/" className="text-base font-semibold tracking-tight">{profile.shortName}</Link>
      <nav className="mt-9 flex flex-col gap-2 overflow-y-auto pr-2">{navigation.map(item => <Link key={item.slug} href={hrefFor(item.slug)} className={`rounded px-2 py-1 text-sm transition-colors ${page === item.slug ? 'bg-ink text-paper' : 'text-muted hover:text-ink'}`}>{item.label}</Link>)}</nav>
      <div className="mt-auto border-t border-border pt-5"><a className="section-num hover:text-ink" href={`mailto:${profile.email}`}>email</a></div>
    </aside>
    <header className="sticky top-0 z-40 flex h-14 items-center justify-between border-b border-border bg-paper/95 px-5 backdrop-blur lg:hidden">
      <Link href="/" className="text-base font-semibold tracking-tight">{profile.shortName}</Link><button onClick={() => setMenuOpen(true)} aria-label="Open menu"><Menu size={21} /></button>
    </header>
    {menuOpen && <div className="fixed inset-0 z-[70] overflow-y-auto bg-paper p-6 lg:hidden"><div className="flex justify-between"><Link href="/" className="text-base font-semibold tracking-tight" onClick={() => setMenuOpen(false)}>{profile.shortName}</Link><button onClick={() => setMenuOpen(false)} aria-label="Close menu"><X /></button></div><nav className="mt-10 flex flex-col gap-5">{navigation.map(item => <Link key={item.slug} href={hrefFor(item.slug)} onClick={() => setMenuOpen(false)} className="text-2xl">{item.label}</Link>)}</nav></div>}
  </>;
}

function Widgets() {
  const [commandOpen, setCommandOpen] = useState(false); const [typingOpen, setTypingOpen] = useState(false); const [query, setQuery] = useState(''); const [sound, setSound] = useState(false); const [typed, setTyped] = useState(''); const [mounted, setMounted] = useState(false); const { theme, setTheme } = useTheme();
  const phrase = 'Fast, clear interfaces make complex work feel simple.';
  useEffect(() => { setMounted(true); const onKey = (event: KeyboardEvent) => { if (event.altKey && event.key.toLowerCase() === 'k') { event.preventDefault(); setCommandOpen(true); } if (event.altKey && event.key.toLowerCase() === 'j') { event.preventDefault(); setTypingOpen(true); } if (event.key === 'Escape') { setCommandOpen(false); setTypingOpen(false); } }; window.addEventListener('keydown', onKey); return () => window.removeEventListener('keydown', onKey); }, []);
  const matches = useMemo(() => navigation.filter(item => item.label.toLowerCase().includes(query.toLowerCase())), [query]);
  return <>
    <div className="fixed bottom-5 right-5 z-30 flex items-center gap-2"><div className="widget-button hidden sm:flex"><Moon size={15}/><select aria-label="Theme" value={mounted ? theme : 'system'} onChange={event => setTheme(event.target.value)} className="max-w-16 bg-transparent text-xs outline-none"><option value="system">System</option><option value="light">Light</option><option value="dark">Dark</option></select></div><button className="widget-button hidden sm:inline-flex" onClick={() => setSound(!sound)} aria-label="Toggle interface sounds">{sound ? <Volume2 size={16} /> : <VolumeX size={16} />}</button><button className="widget-button" aria-label="Find a page" onClick={() => setCommandOpen(true)}><Command size={16} /> <span className="hidden sm:inline">Find a page</span><kbd className="hidden sm:inline">Alt K</kbd></button><button className="widget-button" onClick={() => setTypingOpen(true)} aria-label="Open typing test">⌨ <span className="hidden sm:inline">Typing test</span></button></div>
    {commandOpen && <div className="modal-backdrop" onMouseDown={() => setCommandOpen(false)}><div className="modal-panel" onMouseDown={event => event.stopPropagation()}><div className="flex items-center gap-2 border-b border-border px-4"><Search size={16} className="text-muted"/><input autoFocus value={query} onChange={event => setQuery(event.target.value)} placeholder="Find a page…" className="w-full bg-transparent py-4 outline-none"/></div><div className="p-2">{matches.map(item => <Link href={hrefFor(item.slug)} onClick={() => setCommandOpen(false)} key={item.slug} className="flex justify-between rounded px-3 py-2 hover:bg-ink hover:text-paper"><span>{item.label}</span><span className="section-num">open →</span></Link>)}</div></div></div>}
    {typingOpen && <div className="modal-backdrop" onMouseDown={() => setTypingOpen(false)}><div className="modal-panel max-w-xl p-6" onMouseDown={event => event.stopPropagation()}><div className="flex justify-between"><p className="section-num">typing test</p><button onClick={() => setTypingOpen(false)} aria-label="Close typing test"><X size={18}/></button></div><p className="mt-7 font-mono leading-8 text-muted">{phrase}</p><textarea autoFocus value={typed} onChange={event => setTyped(event.target.value)} className="mt-5 w-full border border-border bg-paper p-3 font-mono outline-none focus:border-ink" rows={3} placeholder="Start typing…"/><p className="mt-3 section-num">{typed.trim() === phrase ? 'Complete — nice work.' : `${typed.length} / ${phrase.length} characters`}</p></div></div>}
  </>;
}

function ResumeLink() {
  return (
    <a className="btn btn-solid text-sm" href={profile.resume} download>
      <Download size={15} aria-hidden="true" /> Download résumé <span className="text-xs opacity-80">PDF</span>
    </a>
  );
}

function Home() {
  return <>
    <section className="pt-8 sm:pt-16">
      <div className="grid grid-cols-[4.5rem_1fr] items-center gap-x-4 gap-y-3 sm:grid-cols-[155px_1fr] sm:items-start sm:gap-x-8 md:grid-cols-[180px_1fr]">
        <div className="relative aspect-square w-full overflow-hidden rounded-lg border border-border sm:row-span-2">
          <Image src="/personal_pic.jpg" alt={profile.name} sizes="(max-width: 639px) 72px, 180px" fill priority className="object-cover grayscale contrast-125" />
        </div>
        <div>
          <h1 className="text-2xl font-semibold leading-tight tracking-tight sm:text-4xl md:text-5xl">{profile.name}</h1>
          <p className="section-num mt-2 flex flex-wrap gap-x-3 gap-y-1 text-xs sm:text-[0.8125rem]">
            <span className="text-ink">{profile.role}</span>
            <span className="inline-flex items-center gap-1"><MapPin size={13} aria-hidden="true" />{profile.location}</span>
          </p>
        </div>
        <div className="col-span-2 sm:col-span-1 sm:col-start-2">
          {profile.bio.map(copy => <p className="max-w-2xl leading-relaxed text-muted [&+p]:mt-3" key={copy}>{copy}</p>)}
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-4">
            <ResumeLink />
            <div className="section-num flex gap-4">
              <External href={profile.github}>GitHub</External>
              <External href={profile.linkedin}>LinkedIn</External>
              <a className="hover:text-ink" href={`mailto:${profile.email}`}>Email</a>
            </div>
          </div>
        </div>
      </div>
      <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-4">
        {highlights.map(({ value, label }) => (
          <div className="flex flex-col-reverse justify-end gap-1 bg-paper p-4 sm:p-5" key={label}>
            <dt className="text-sm leading-snug text-muted">{label}</dt>
            <dd className="font-pixel text-2xl sm:text-3xl">{value}</dd>
          </div>
        ))}
      </dl>
    </section>
    <section className="page-section">
      <SectionTitle number="01" title="selected projects" href="/projects" />
      <ProjectGrid items={projects.slice(0, 3)} compact />
    </section>
    <section className="page-section">
      <SectionTitle number="02" title="experience" href="/experience" />
      <div className="divide-y divide-border">
        {experience.slice(0, 3).map(item => (
          <article className="py-5 first:pt-0" key={item.company}>
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 className="font-medium">{item.company} <span className="font-normal text-muted">· {item.role}</span></h3>
              <span className="section-num">{item.dates}</span>
            </div>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">{item.summary}</p>
          </article>
        ))}
      </div>
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <Link href="/stack" className="section-num hover:text-ink">Tech stack →</Link>
        <Tags items={['Laravel', 'PostgreSQL', 'React', 'TypeScript', 'Python', 'Vue.js', 'Microsoft Azure']} />
      </div>
    </section>
    <section className="page-section">
      <SectionTitle number="03" title="how I can help" href="/consulting" />
      <div className="grid gap-4 md:grid-cols-3">
        {services.slice(0, 3).map(service => (
          <article className="card p-5" key={service.title}>
            <h3 className="font-medium">{service.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{service.description}</p>
          </article>
        ))}
      </div>
    </section>
    <section className="page-section">
      <SectionTitle number="04" title="github" />
      <GitHubProjects />
      <GithubContributions />
    </section>
    <section className="page-section">
      <SectionTitle number="05" title="say hello" />
      <ContactBlock />
    </section>
  </>;
}

function GitHubProjects() {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {repositories.map(repo => (
        <a key={repo.href} className="card flex flex-col gap-3 p-5 hover:border-ink" href={repo.href} target="_blank" rel="noreferrer">
          <h3 className="flex items-start justify-between gap-2 font-medium">
            {repo.name} <ArrowUpRight className="mt-1 shrink-0" size={16} aria-hidden="true" />
          </h3>
          <p className="grow text-sm leading-relaxed text-muted">{repo.description}</p>
          <Tags items={repo.stack} />
        </a>
      ))}
    </div>
  );
}

function ExperiencePage() {
  return <>
    <PageIntro title="experience">I’ve spent over six years building web software for teams in the Isle of Man, the US, Australia and the Philippines.</PageIntro>
    <div className="mt-5"><ResumeLink /></div>
    <section className="page-section">
      <SectionTitle number="01" title="work history" />
      <div className="divide-y divide-border">
        {experience.map(item => (
          <article className="grid gap-4 py-8 first:pt-0 md:grid-cols-[13rem_1fr] md:gap-8" key={item.company}>
            <div>
              <h3 className="text-lg font-semibold">{item.company}</h3>
              {item.formerName && <p className="text-sm text-muted">Formerly {item.formerName}</p>}
              <p className="section-num mt-2">{item.dates}</p>
              <p className="mt-1 text-sm text-muted">{item.location}</p>
            </div>
            <div>
              <h4 className="text-lg font-medium">{item.role}</h4>
              <p className="mt-2 leading-relaxed">{item.summary}</p>
              {item.details && (
                <ul className="my-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted">
                  {item.details.map(detail => <li key={detail}>{detail}</li>)}
                </ul>
              )}
              {item.skills && <Tags items={item.skills} />}
            </div>
          </article>
        ))}
      </div>
    </section>
    <section className="page-section">
      <SectionTitle number="02" title="education" />
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="text-lg font-medium">{education.school}</h3>
        <p className="section-num">{education.dates}</p>
      </div>
      <p className="mt-2">{education.degree}</p>
      <p className="mt-1 text-sm text-muted">{education.award}</p>
    </section>
    <section className="page-section">
      <SectionTitle number="03" title="certifications" />
      <h3 className="font-medium">Microsoft Technology Associate (MTA) · 2018</h3>
      <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-muted">
        {education.certifications.map(cert => <li key={cert}>{cert}</li>)}
      </ul>
      <h3 className="mt-8 mb-3 font-medium">Spoken languages</h3>
      <Tags items={education.languages} />
    </section>
  </>;
}

function ProjectGrid({ items = projects, compact = false }: { items?: typeof projects; compact?: boolean }) {
  const [selectedProject, setSelectedProject] = useState<(typeof projects)[number] | null>(null);
  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => event.key === 'Escape' && setSelectedProject(null);
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, []);
  if (compact) return <><div className="divide-y divide-border">{items.map(project => <article className="grid grid-cols-[4.5rem_minmax(0,1fr)] gap-x-4 gap-y-2 py-5 first:pt-0 sm:grid-cols-[4.5rem_1fr_auto] sm:items-center" key={project.title}>{project.image ? <button type="button" onClick={() => setSelectedProject(project)} className="relative h-[4.5rem] w-[4.5rem] overflow-hidden rounded border border-border bg-subtle/10 transition hover:border-ink" aria-label={`View ${project.title} image`}><Image src={project.image} alt={`${project.title} preview`} fill className="object-cover grayscale transition hover:grayscale-0" sizes="72px"/></button> : <div className="flex h-[4.5rem] w-[4.5rem] items-center justify-center rounded border border-border font-pixel text-xs text-muted">AI</div>}<div><p className="section-num">{project.category}</p><h3 className="mt-1 font-medium">{project.title}</h3><p className="mt-1 max-w-2xl text-sm text-muted">{project.description}</p></div><div className="col-start-2 text-sm whitespace-nowrap sm:col-start-auto"><External href={project.href}>View project</External></div></article>)}</div>{selectedProject?.image && <div className="modal-backdrop" onMouseDown={() => setSelectedProject(null)}><div className="modal-panel max-w-5xl overflow-hidden" onMouseDown={event => event.stopPropagation()}><div className="flex items-center justify-between border-b border-border px-4 py-3"><p className="font-medium text-sm">{selectedProject.title}</p><button type="button" onClick={() => setSelectedProject(null)} aria-label="Close image preview"><X size={18}/></button></div><div className="relative aspect-video w-full bg-ink/5"><Image src={selectedProject.image} alt={`${selectedProject.title} full preview`} fill sizes="(max-width: 1024px) 100vw, 1024px" className="object-contain" priority/></div></div></div>}</>;
  return <div className="grid gap-5 md:grid-cols-2">{items.map(project => <article className="card flex flex-col overflow-hidden" key={project.title}>{project.image ? <div className="relative aspect-[16/8] border-b border-border bg-subtle/10"><Image src={project.image} alt={`${project.title} preview`} fill sizes="(max-width: 767px) 100vw, 470px" className="object-cover grayscale transition hover:grayscale-0"/></div> : <div className="flex aspect-[16/8] items-center justify-center border-b border-border font-pixel text-muted">AI</div>}<div className="flex grow flex-col items-start p-5"><p className="section-num">{project.badge} · {project.category}</p><h3 className="mt-2 text-lg font-medium">{project.title}</h3><p className="mt-2 grow text-sm leading-relaxed text-muted">{project.description}</p><div className="mt-4"><Tags items={project.stack}/></div><div className="mt-5 text-sm"><External href={project.href}>{project.image ? "View project" : "Visit Vyde"}</External></div></div></article>)}</div>;
}

function PageIntro({ title, children }: { title: string; children: React.ReactNode }) { return <section className="pt-8 sm:pt-16"><h1 className="font-pixel text-3xl sm:text-4xl">{title}</h1><p className="mt-4 max-w-2xl leading-relaxed text-muted">{children}</p></section>; }
function ContentPage({ page }: { page: Page }) {
  if (page === 'projects') return <>
    <PageIntro title="projects">A selection of my work in payroll, accounting, analytics and e-commerce, plus public repositories you can explore on GitHub.</PageIntro>
    <section className="page-section">
      <SectionTitle number="01" title="product work" />
      <ProjectGrid />
    </section>
    <section className="page-section" id="github">
      <SectionTitle number="02" title="public repositories" />
      <GitHubProjects />
      <div className="section-num mt-5"><External href={profile.github}>More on GitHub</External></div>
    </section>
  </>;
  if (page === 'experience') return <ExperiencePage />;
  if (page === 'stack') return <><PageIntro title="tech stack">The languages, frameworks, services, and tools I use to build and ship web products.</PageIntro><section className="page-section divide-y divide-border border-t border-border">{Object.entries(stack).map(([category, items]) => <div className="grid gap-4 py-5 sm:grid-cols-[190px_1fr]" key={category}><h2 className="section-num uppercase">{category}</h2><Tags items={items}/></div>)}</section></>;
  if (page === 'resources') return <><PageIntro title="resources">A compact set of references I return to for building web software, making product decisions, and working with AI.</PageIntro><section className="page-section space-y-9">{Object.entries(resources).map(([category, entries]) => <div key={category}><h2 className="mb-4 font-pixel text-lg">{category}</h2><div className="grid gap-3 md:grid-cols-2">{entries.map(([name, description]) => <article className="card p-4" key={name}><h3 className="font-medium">{name}</h3><p className="mt-1 text-sm text-muted">{description}</p></article>)}</div></div>)}<a href={`mailto:${profile.email}?subject=Resource%20suggestion`} className="btn">Missing something? Send me a link <ArrowUpRight size={15}/></a></section></>;
  if (page === 'consulting') return <><PageIntro title="consulting">I help teams plan, build, and improve web products through practical technical direction and hands-on delivery.</PageIntro><section className="page-section"><div className="grid gap-4 md:grid-cols-2">{services.map(service => <article className="card p-5" key={service.title}><p className="section-num">{service.price}</p><h2 className="mt-3 font-medium">{service.title}</h2><p className="mt-2 text-sm leading-relaxed text-muted">{service.description}</p><div className="mt-4"><Tags items={service.features}/></div></article>)}</div><div className="mt-12"><ContactBlock /></div></section></>;
  if (page === 'gear') return <><PageIntro title="gear">The practical tools and working environment behind my everyday development workflow.</PageIntro><section className="page-section space-y-8">{[['Development', ['VS Code', 'Linux', 'Git', 'GitHub', 'Docker', 'Postman']], ['AI coding tools', ['Claude Code', 'OpenAI Codex', 'GitHub Copilot']], ['Design & collaboration', ['Jira', 'Figma', 'Linear', 'Slack', 'Notion']], ['Delivery', ['Microsoft Azure', 'AWS', 'Vercel', 'Nginx', 'CI/CD pipelines']]].map(([category, items]) => <div key={category as string}><h2 className="mb-3 font-pixel text-lg">{category}</h2><Tags items={items as string[]}/></div>)}</section></>;
  return <Home />;
}
function ContactBlock() { return <div className="card flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between"><div><h2 className="font-pixel text-lg">Let&apos;s work together</h2><p className="mt-2 text-muted">Tell me what you&apos;re building and where you need help.</p></div><a href={`mailto:${profile.email}`} className="btn btn-solid">Get in touch <ArrowUpRight size={15}/></a></div>; }
function Footer() { return <footer className="mt-16 border-t border-border py-8"><div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"><p className="section-num">© {new Date().getFullYear()} {profile.name}</p><div className="flex gap-4 section-num"><External href={profile.github}>github</External><External href={profile.linkedin}>linkedin</External><a href={`mailto:${profile.email}`}>email</a></div></div></footer>; }
export default function PortfolioApp({ page = 'home' }: { page?: Page }) { return <><Header page={page}/><main className="min-h-screen lg:ml-64 lg:w-[calc(100%-16rem)]"><div className="mx-auto max-w-5xl px-5 pb-20 sm:px-8 lg:px-10"><ContentPage page={page}/><Footer/></div></main><Widgets/></>; }
