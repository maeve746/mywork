'use client'

import {
  ArrowUpRight,
  Bot,
  BrainCircuit,
  BriefcaseBusiness,
  Code2,
  Container,
  Database,
  Dock,
  ExternalLink,
  GraduationCap,
  Github,
  Home,
  Instagram,
  Linkedin,
  Mail,
  Monitor,
  Moon,
  Network,
  PanelsTopLeft,
  Rocket,
  Server,
  Sparkles,
  Sun,
  Terminal,
  Twitter,
  Workflow,
  Zap,
} from 'lucide-react'
import { motion } from 'framer-motion'
import Image from 'next/image'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

type IconType = React.ComponentType<React.SVGProps<SVGSVGElement>>

const fadeUp = {
  initial: { opacity: 0, y: 12 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.35, ease: 'easeOut' },
} as const

const projectIcons = [
  {
    title: 'Mail Plus',
    description: 'AI email attention assistant',
    icon: Mail,
    accent: 'text-cyan-300',
  },
  {
    title: 'AgentDock',
    description: 'Control center for AI agents',
    icon: Dock,
    accent: 'text-violet-300',
  },
  {
    title: 'AI Trading Agent',
    description: 'Multi-agent market research and paper trading platform',
    icon: BrainCircuit,
    accent: 'text-emerald-300',
  },
]

const skills = [
  ['React', Code2, 'text-cyan-300'],
  ['Next.js', PanelsTopLeft, 'text-white'],
  ['TypeScript', Terminal, 'text-blue-300'],
  ['JavaScript', Code2, 'text-yellow-300'],
  ['Python', Terminal, 'text-emerald-300'],
  ['FastAPI', Zap, 'text-teal-300'],
  ['Node.js', Server, 'text-green-300'],
  ['Supabase', Database, 'text-emerald-300'],
  ['PostgreSQL', Database, 'text-sky-300'],
  ['MongoDB', Database, 'text-green-400'],
  ['Redis', Database, 'text-red-300'],
  ['Docker', Container, 'text-sky-300'],
  ['Tailwind CSS', Sparkles, 'text-cyan-300'],
  ['Framer Motion', Workflow, 'text-pink-300'],
  ['LangGraph', Network, 'text-purple-300'],
  ['OpenAI API', BrainCircuit, 'text-lime-300'],
  ['RAG', Network, 'text-orange-300'],
  ['AI Agents', Bot, 'text-violet-300'],
  ['n8n', Workflow, 'text-rose-300'],
  ['OAuth', Zap, 'text-indigo-300'],
  ['REST APIs', Server, 'text-zinc-300'],
  ['Git', Github, 'text-orange-300'],
  ['GitHub', Github, 'text-white'],
  ['Vercel', Rocket, 'text-white'],
  ['AWS', Server, 'text-amber-300'],
] satisfies Array<[string, IconType, string]>

const experiences = [
  {
    role: 'AI Agent Developer Intern',
    company: 'Build Club',
    period: '2 Months',
    description:
      'Built AI agents, automation workflows, tool-calling systems, memory systems, and multi-step LLM workflows.',
  },
  {
    role: 'Full-Stack Developer',
    company: 'US Startups',
    description:
      'Worked with early-stage startups across frontend, backend, AI integrations, APIs, databases, and rapid product development.',
  },
  {
    role: 'Freelance Full-Stack Developer',
    company: 'Client Work',
    description:
      'Built responsive web applications, API integrations, authentication, databases, and payment systems for clients.',
  },
]

const featuredProjects = [
  {
    title: 'Mail Plus',
    description:
      'AI assistant that analyzes Gmail conversations and surfaces only emails requiring replies, follow-ups, payments, or decisions.',
    technologies: ['Next.js', 'Supabase', 'Gmail API', 'OpenAI', 'TypeScript'],
    icon: Mail,
  },
  {
    title: 'AgentDock',
    description:
      'Centralized workspace for AI agents, shared memory, project context, skills, and generated agent configuration files.',
    technologies: ['Next.js', 'Supabase', 'AI Agents', 'TypeScript'],
    icon: Dock,
  },
  {
    title: 'AI Trading Agent',
    description:
      'Multi-agent trading research platform with market analysis, strategy agents, risk checks, paper trading, and backtesting.',
    technologies: ['Python', 'FastAPI', 'LangGraph', 'Alpaca', 'PostgreSQL'],
    icon: BrainCircuit,
  },
]

const education = [
  {
    institution: 'Banasthali Vidyapith',
    detail: 'Currently in third year',
    period: '2024 - 2028',
  },
  {
    institution: 'BITS Pilani',
    detail: 'Class 12th',
    period: '2023 - 2024',
  },
]

const contactLinks = [
  [
    'LinkedIn',
    Linkedin,
    'https://www.linkedin.com/in/monu-poonia-5b37a1347/',
    'text-sky-300',
  ],
  ['X / Twitter', Twitter, 'https://x.com/Maeveshee', 'text-zinc-300'],
  ['Email', Mail, 'mailto:monupoonia746@gmail.com', 'text-cyan-300'],
  ['Instagram', Instagram, 'https://instagram.com/monupoonia', 'text-pink-300'],
] satisfies Array<[string, IconType, string, string]>

const dockItems = [
  ['Home', Home, '#home'],
  ['Projects', Rocket, '#projects'],
  ['Skills', Code2, '#skills'],
  ['Contact', Mail, '#contact'],
  ['GitHub', Github, 'https://github.com'],
  ['LinkedIn', Linkedin, 'https://www.linkedin.com/in/monu-poonia-5b37a1347/'],
  ['X', Twitter, 'https://x.com/Maeveshee'],
  ['Email', Mail, 'mailto:monupoonia746@gmail.com'],
] satisfies Array<[string, IconType, string]>

function ProfileHeader() {
  return (
    <motion.section
      id="home"
      {...fadeUp}
      className="thin-card overflow-hidden rounded-xl"
    >
      <div className="flex flex-col gap-6 p-5 sm:flex-row sm:items-start sm:p-6">
        <motion.div
          whileHover={{ scale: 1.02 }}
          className="group relative h-24 w-24 shrink-0 overflow-hidden rounded-xl border border-dashed border-zinc-700 bg-zinc-950 sm:h-28 sm:w-28"
        >
          <Image
            src="/me.jpeg"
            alt="Maeve"
            fill
            priority
            sizes="(min-width: 640px) 112px, 96px"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-white/5" />
          <div className="absolute inset-0 opacity-0 shadow-[0_0_36px_rgba(34,211,238,0.32)] transition group-hover:opacity-100" />
        </motion.div>

        <div className="min-w-0 flex-1">
          <p className="mono text-xs uppercase text-zinc-500">developer / ai builder</p>
          <h1 className="mt-2 text-4xl font-semibold tracking-tight text-white sm:text-[42px]">
            Maeve
          </h1>
          <p className="mt-2 text-base text-zinc-300">
            building AI products from 0 <span className="text-zinc-500">-&gt;</span> 1.
          </p>

          <div className="mt-5 space-y-3 text-sm leading-6 text-zinc-400">
            <p>
              I build AI-powered <InlinePill icon={PanelsTopLeft}>Web</InlinePill> and{' '}
              <InlinePill icon={Monitor}>Desktop</InlinePill> products.
            </p>
            <p>
              Working across Full-Stack AI, Agentic AI, Automation, and GTM
              Engineering.
            </p>
            <p>
              Shipping products with Next.js, Python, Supabase, and LLMs.
            </p>
          </div>
        </div>
      </div>
    </motion.section>
  )
}

function InlinePill({
  icon: Icon,
  children,
}: {
  icon: IconType
  children: React.ReactNode
}) {
  return (
    <span className="mx-1 inline-flex items-center gap-1 rounded-full border border-dashed border-zinc-700 bg-zinc-950 px-2 py-0.5 align-middle text-xs text-zinc-100">
      <Icon className="h-3 w-3 text-cyan-300" />
      {children}
    </span>
  )
}

function SectionDivider({ title, id }: { title: string; id?: string }) {
  return (
    <div id={id} className="scroll-mt-24 pt-8">
      <div className="dotted-divider mb-5" />
      <h2 className="text-[22px] font-semibold tracking-tight text-white">{title}</h2>
    </div>
  )
}

function ProjectIcon({
  title,
  description,
  icon: Icon,
  accent,
}: {
  title: string
  description: string
  icon: IconType
  accent: string
}) {
  return (
    <motion.button
      type="button"
      whileHover={{ y: -3 }}
      whileTap={{ scale: 0.98 }}
      className="thin-card group flex min-h-40 flex-col rounded-lg p-4 text-left transition hover:border-zinc-500 hover:bg-zinc-900/80"
    >
      <div className="mb-5 flex h-9 w-9 items-center justify-center rounded-md border border-dashed border-zinc-700 bg-black">
        <Icon className={cn('h-4 w-4', accent)} />
      </div>
      <h3 className="text-sm font-medium text-white">{title}</h3>
      <p className="mt-2 text-xs leading-5 text-zinc-500">{description}</p>
      <ArrowUpRight className="mt-auto h-4 w-4 text-zinc-700 transition group-hover:text-zinc-300" />
    </motion.button>
  )
}

function SkillBadge({
  name,
  icon: Icon,
  color,
}: {
  name: string
  icon: IconType
  color: string
}) {
  return (
    <motion.span
      whileHover={{ y: -2 }}
      className="inline-flex items-center gap-2 rounded-full border border-dashed border-zinc-800 bg-zinc-950/90 px-3 py-1.5 text-sm text-zinc-100 transition hover:border-zinc-600 hover:bg-zinc-900 hover:shadow-[0_0_18px_rgba(255,255,255,0.055)]"
    >
      <Icon className={cn('h-3.5 w-3.5', color)} />
      {name}
    </motion.span>
  )
}

function ExperienceCard({
  role,
  company,
  period,
  description,
}: {
  role: string
  company: string
  period?: string
  description: string
}) {
  return (
    <motion.article
      {...fadeUp}
      className="thin-card flex gap-4 rounded-lg p-4 transition hover:border-zinc-600"
    >
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-dashed border-zinc-800 bg-black">
        <BriefcaseBusiness className="h-4 w-4 text-zinc-300" />
      </div>
      <div>
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <h3 className="text-sm font-medium text-white">{role}</h3>
          <span className="text-zinc-600">-</span>
          <p className="text-sm text-zinc-400">{company}</p>
          {period ? (
            <span className="mono rounded-full border border-dashed border-zinc-800 px-2 py-0.5 text-[11px] text-zinc-500">
              {period}
            </span>
          ) : null}
        </div>
        <p className="mt-2 text-sm leading-6 text-zinc-500">{description}</p>
      </div>
    </motion.article>
  )
}

function EducationCard({
  institution,
  detail,
  period,
}: {
  institution: string
  detail: string
  period: string
}) {
  return (
    <motion.article
      {...fadeUp}
      className="thin-card flex gap-4 rounded-lg p-4 transition hover:border-zinc-600"
    >
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-dashed border-zinc-800 bg-black">
        <GraduationCap className="h-4 w-4 text-cyan-300" />
      </div>
      <div>
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <h3 className="text-sm font-medium text-white">{institution}</h3>
          <span className="mono rounded-full border border-dashed border-zinc-800 px-2 py-0.5 text-[11px] text-zinc-500">
            {period}
          </span>
        </div>
        <p className="mt-2 text-sm leading-6 text-zinc-500">{detail}</p>
      </div>
    </motion.article>
  )
}

function ProjectCard({
  title,
  description,
  technologies,
  icon: Icon,
}: {
  title: string
  description: string
  technologies: string[]
  icon: IconType
}) {
  return (
    <motion.article
      {...fadeUp}
      whileHover={{ y: -4 }}
      className="thin-card overflow-hidden rounded-xl transition hover:border-zinc-500"
    >
      <div className="border-b border-dashed border-zinc-800 p-4">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="text-base font-semibold text-white">{title}</h3>
            <p className="mt-2 text-sm leading-6 text-zinc-400">{description}</p>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              aria-label={`${title} GitHub`}
              className="flex h-8 w-8 items-center justify-center rounded-md border border-dashed border-zinc-800 bg-black text-zinc-400 transition hover:border-zinc-600 hover:text-white"
            >
              <Github className="h-4 w-4" />
            </button>
            <Button variant="ghost" size="sm" type="button">
              Live Demo
              <ExternalLink className="h-3.5 w-3.5" />
            </Button>
          </div>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {technologies.map((technology) => (
            <span
              key={technology}
              className="mono rounded-full border border-dashed border-zinc-800 bg-black px-2.5 py-1 text-[11px] text-zinc-400"
            >
              {technology}
            </span>
          ))}
        </div>
      </div>
      <div className="p-4">
        <div className="relative h-36 overflow-hidden rounded-lg border border-dashed border-zinc-800 bg-black">
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:28px_28px]" />
          <div className="absolute left-4 top-4 flex items-center gap-2 rounded-md border border-dashed border-zinc-800 bg-zinc-950/90 px-3 py-2">
            <Icon className="h-4 w-4 text-cyan-300" />
            <span className="mono text-xs text-zinc-400">{title.toLowerCase()}</span>
          </div>
          <div className="absolute bottom-4 left-4 right-4 h-12 rounded-md border border-dashed border-zinc-800 bg-zinc-950/80" />
          <div className="absolute bottom-8 left-7 h-1.5 w-32 rounded bg-zinc-700" />
          <div className="absolute bottom-8 right-7 h-1.5 w-16 rounded bg-zinc-800" />
        </div>
      </div>
    </motion.article>
  )
}

function ContactLink({
  label,
  icon: Icon,
  href,
  color,
}: {
  label: string
  icon: IconType
  href: string
  color: string
}) {
  return (
    <motion.a
      href={href}
      whileHover={{ y: -3 }}
      whileTap={{ scale: 0.98 }}
      className="thin-card group flex items-center justify-between rounded-lg p-4 transition hover:border-zinc-500"
    >
      <span className="flex items-center gap-3">
        <span className="flex h-9 w-9 items-center justify-center rounded-md border border-dashed border-zinc-800 bg-black">
          <Icon className={cn('h-4 w-4', color)} />
        </span>
        <span className="text-sm font-medium text-white">{label}</span>
      </span>
      <ArrowUpRight className="h-4 w-4 text-zinc-700 transition group-hover:text-zinc-300" />
    </motion.a>
  )
}

function FloatingDock({
  theme,
  onThemeToggle,
}: {
  theme: 'dark' | 'light'
  onThemeToggle: () => void
}) {
  const ThemeIcon = theme === 'dark' ? Moon : Sun
  const themeLabel = theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'

  return (
    <motion.nav
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.25, duration: 0.35 }}
      className="fixed bottom-5 left-1/2 z-50 flex -translate-x-1/2 items-center gap-1 rounded-full border border-dashed border-white/10 bg-zinc-950/72 px-2 py-2 shadow-2xl shadow-black/50 backdrop-blur-xl"
      aria-label="Portfolio navigation"
    >
      {dockItems.map(([label, Icon, href]) => (
        <motion.a
          key={label}
          href={href}
          aria-label={label}
          title={label}
          whileHover={{ y: -4, scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          className="flex h-9 w-9 items-center justify-center rounded-full text-zinc-400 transition hover:bg-white/10 hover:text-white"
        >
          <Icon className="h-4 w-4" />
        </motion.a>
      ))}
      <span className="mx-1 h-5 w-px bg-zinc-800" />
      <motion.button
        type="button"
        aria-label={themeLabel}
        title={themeLabel}
        onClick={onThemeToggle}
        whileHover={{ y: -4, scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        className="flex h-9 w-9 items-center justify-center rounded-full text-zinc-400 transition hover:bg-white/10 hover:text-white"
      >
        <ThemeIcon className="h-4 w-4" />
      </motion.button>
    </motion.nav>
  )
}

export default function HomePage() {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark')
  const isLight = theme === 'light'

  return (
    <main
      className={cn(
        'portfolio-page relative min-h-screen px-4 pb-28 pt-10 transition-colors duration-300 sm:px-6 sm:pt-14',
        isLight && 'light-theme',
      )}
    >
      <div className="site-background" aria-hidden="true" />
      <div className="content-rails" aria-hidden="true" />

      <div className="portfolio-frame mx-auto w-full max-w-[760px] rounded-2xl px-4 py-5 sm:px-8 sm:py-8">
        <ProfileHeader />

        <motion.section {...fadeUp}>
          <SectionDivider title="Projects" id="projects" />
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {projectIcons.map((project) => (
              <ProjectIcon key={project.title} {...project} />
            ))}
          </div>
        </motion.section>

        <motion.section {...fadeUp}>
          <SectionDivider title="Skills" id="skills" />
          <div className="flex flex-wrap gap-2">
            {skills.map(([name, Icon, color]) => (
              <SkillBadge key={name} name={name} icon={Icon} color={color} />
            ))}
          </div>
        </motion.section>

        <section>
          <SectionDivider title="Work Experience" />
          <div className="space-y-3">
            {experiences.map((experience) => (
              <ExperienceCard key={`${experience.role}-${experience.company}`} {...experience} />
            ))}
          </div>
        </section>

        <section>
          <SectionDivider title="Education" />
          <div className="space-y-3">
            {education.map((item) => (
              <EducationCard key={item.institution} {...item} />
            ))}
          </div>
        </section>

        <section>
          <SectionDivider title="Featured Projects" />
          <div className="space-y-4">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.title} {...project} />
            ))}
          </div>
        </section>

        <motion.section {...fadeUp}>
          <SectionDivider title="Want to connect?" id="contact" />
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {contactLinks.map(([label, Icon, href, color]) => (
              <ContactLink
                key={label}
                label={label}
                icon={Icon}
                href={href}
                color={color}
              />
            ))}
          </div>
        </motion.section>
      </div>

      <FloatingDock
        theme={theme}
        onThemeToggle={() => setTheme(isLight ? 'dark' : 'light')}
      />
    </main>
  )
}
