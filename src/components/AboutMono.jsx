import React from 'react';
import {
    Calendar,
    Mail,
    Github,
    Linkedin,
    Bot,
    GitFork,
    Heart,
    FileText,
    FileDown,
} from 'lucide-react';
import ContributionHeatmap from './ContributionHeatmap';
import CopyEmail from './CopyEmail';
import KoiPond from './KoiPond';
import ResearchAgentLink from './ResearchAgentLink';
import { motion, useReducedMotion } from 'framer-motion';

// Pre-bind the motion element so it's referenced as a value (lint-friendly).
const MotionSection = motion.section;

// Shared class fragments for consistent light/dark rhythm.
const PILL =
    'inline-flex items-center gap-1.5 rounded-full bg-gray-100 px-3 py-1.5 text-sm text-gray-800 transition-colors hover:bg-gray-200 dark:bg-neutral-800 dark:text-neutral-200 dark:hover:bg-neutral-700';
const STRONG = 'font-semibold text-gray-900 dark:text-neutral-100';
const BODY = 'text-[15px] leading-relaxed text-gray-700 dark:text-neutral-300';
const LINK =
    'text-gray-900 underline decoration-gray-300 underline-offset-4 hover:decoration-gray-900 dark:text-neutral-100 dark:decoration-neutral-600 dark:hover:decoration-neutral-200';

// Fade-and-rise reveal when a section scrolls into view (respects reduced motion).
const Reveal = ({ children, className = '' }) => {
    const reduce = useReducedMotion();
    return (
        <MotionSection
            className={className}
            initial={reduce ? false : { opacity: 0, y: 16 }}
            whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
        >
            {children}
        </MotionSection>
    );
};

// Colored language/framework icon from the devicon set.
const DevIcon = ({ name, className = '' }) => (
    <i className={`devicon-${name} colored ${className}`} aria-hidden="true" />
);

// Section label — tracked-out uppercase, doubles as an anchor target.
const SectionLabel = ({ children, id }) => (
    <h2
        id={id}
        className="text-sm font-semibold uppercase tracking-[0.15em] text-gray-500 dark:text-neutral-400"
    >
        {children}
    </h2>
);

const openSourceContributions = [
    {
        org: 'Checkstyle',
        devicon: 'java-plain',
        avatar: 'https://github.com/checkstyle.png',
        items: [
            {
                id: '#18931',
                kind: 'Issue',
                state: 'approved',
                title: 'Example of validation for Large Constant Collection',
                href: 'https://github.com/checkstyle/checkstyle/issues/18931',
            },
            {
                id: '#21478',
                kind: 'Issue',
                state: 'approved',
                title:
                    'SuppressWarningsCheck: StringIndexOutOfBoundsException on string concatenation or cast inside a ternary in @SuppressWarnings',
                href: 'https://github.com/checkstyle/checkstyle/issues/21478',
            },
        ],
    },
    {
        org: 'Skore (:probabl.)',
        devicon: 'scikitlearn-original',
        avatar: 'https://github.com/probabl-ai.png',
        items: [
            {
                id: '#3331',
                kind: 'PR',
                state: 'merged',
                featured: true,
                title: 'feat(checks): Detect data leakage from duplicate train/test rows (SKD017)',
                href: 'https://github.com/probabl-ai/skore/pull/3331',
            },
            {
                id: '#3229',
                kind: 'PR',
                state: 'merged',
                title: 'test(checks): Increase coverage for CheckNotApplicable cases',
                href: 'https://github.com/probabl-ai/skore/pull/3229',
            },
            {
                id: '#2948',
                kind: 'PR',
                state: 'merged',
                title:
                    'fix(skore/checks): Prevent memory bottleneck in CheckCorrelatedFeatures for high-dimensional data',
                href: 'https://github.com/probabl-ai/skore/pull/2948',
            },
        ],
    },
    {
        org:'mesa',
        devicon: 'robot',
        avatar: 'https://github.com/mesa.png',
        items: [
            {
                id: '#3858',
                kind: 'PR',
                state: 'merged',
                title: 'Fix _get_hexmesh mutable cache return and wrong type hint',
                href: 'https://github.com/mesa/mesa/pull/3858',
            },
        ],
    },
    {
        org: 'pgmpy',
        devicon: 'python-plain',
        avatar: 'https://github.com/pgmpy.png',
        items: [
            {
                id: '#3552',
                kind: 'Issue',
                state: 'open',
                title: '[ENH] Add Likelihood Weighting (Importance Sampling) to ApproxInference',
                href: 'https://github.com/pgmpy/pgmpy/issues/3552',
            },
        ],
    },
];

const techStack = [
    { devicon: 'react-original', label: 'React' },
    { devicon: 'python-plain', label: 'Python' },
    { devicon: 'java-plain', label: 'Java' },
    { devicon: 'spring-plain', label: 'Spring Boot' },
    { devicon: 'mysql-original', label: 'MySql'},
    { devicon: 'mongodb-plain', label: 'MongoDB'},
    { lucide: Bot, label: 'Agentic AI' },
    { devicon: 'pytorch-original', label: 'PyTorch' },
    { devicon: 'tensorflow-original', label: 'Tensorflow' },
    { devicon: 'scikitlearn-plain', label: 'scikit-learn' },
    { devicon: 'amazonwebservices-plain', label: 'AWS' },
    { devicon: 'tailwindcss-original', label: 'Tailwind' },
    { devicon: 'azure-plain', label: 'Azure'}
];

const BLOG_URL = 'https://yashvisharma1204.github.io/neural.y/';

const experience = [
    {
        period: 'Feb 2026 — Present',
        role: 'SDE Intern',
        org: 'Nielsen',
        logo: 'logos/nielsen.png',
        href: 'https://www.nielsen.com',
        detail: 'Full-stack engineering in Java, Spring Boot and Angular for Enablement and Audience Measurement Team.',
    },
    {
        period: 'June 2025 — Aug 2025',
        role: 'Data Science Intern',
        org: 'Futurense Technologies',
        logo: 'logos/futurense.svg',
        href: 'https://www.futurense.com',
        detail: 'ML, Power BI & AWS on real-world datasets.',
    },
    {
        period: 'June 2024 - Aug 2024',
        role: 'Software Engineering Fellow',
        org: 'Headstarter AI',
        logo: 'logos/headstarter.png',
        href: 'https://headstarter.co',
        detail: 'Built Pantry Insight & Resume Builder during the fellowship.',
    },
];

const writing = [
    { tag: 'Paper Breakdown', title: 'Attention Is All You Need', status: 'Implemented' },
    { tag: 'Agentic AI', title: 'Research Agent', status: 'Notes' },
    { tag: 'Model Compression', title: 'Shrinking DistilBERT', status: 'Complete' },
    { tag: 'Model Optimization', title: 'Custom Second-Order Optimizer', status: 'Complete' },
];

const socials = [
    { icon: Github, label: 'GitHub', href: 'https://github.com/yashvisharma1204' },
    { icon: Linkedin, label: 'LinkedIn', href: 'https://linkedin.com/in/yashvisharma1204' },
];

// Reusable pill for icon + label lists.
const IconPill = ({ children }) => <span className={PILL}>{children}</span>;

const About = () => {
    return (
        <div className="min-h-screen w-full bg-white font-mono text-gray-900 transition-colors dark:bg-neutral-950 dark:text-neutral-100">
            <a
                href="#main"
                className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-gray-900 focus:px-3 focus:py-2 focus:text-sm focus:text-white"
            >
                Skip to content
            </a>

            <main id="main" className="mx-auto max-w-4xl px-6 pt-10 pb-24">
                {/* Hero */}
                <section aria-labelledby="hero-name">
                    <KoiPond className="mb-8 rounded-xl" />
                    <div className="flex items-center gap-4">
                    {/* <img
                        src="idk.jpg"
                        alt="Portrait of Yashvi Sharma"
                        className="h-14 w-14 shrink-0 rounded-full object-cover"
                    /> */}

                    <h1 id="hero-name" className="text-2xl font-bold">
                        Hey, I&rsquo;m{' '}
                        <a
                            href="https://linkedin.com/in/yashvisharma1204"
                            className="text-slate-700 underline decoration-slate-300 underline-offset-4 hover:decoration-slate-700 dark:text-neutral-200 dark:decoration-neutral-600"
                            target="_blank"
                            rel="noreferrer"
                        >
                            Yashvi Sharma
                        </a>
                        !
                    </h1>
                    </div>

                    <div className={`mt-5 space-y-4 ${BODY}`}>
                        {/* Who I am & what I like */}
                        <p>
                            I am 22 years old, final year <strong className={STRONG}>B.Tech CSE </strong>{' '}
                            student from Delhi, India <strong className={STRONG}>LPU</strong> 🇮🇳 .
                            <br></br>
                            I am currently a {' '}
                            <strong className={STRONG}>SDE Intern @ Nielsen</strong>, where I build full-stack features
                            in Java, Spring Boot, Typescript and Angular. 
                        </p>
                        {/* What I do: research & writing */}
                        <p>
                            I like understanding what happens underneath a model, so I{' '}
                            <strong className={STRONG}>implement papers from scratch</strong>, fine tune, compress and optimize
                            models, and write up what I learn on{' '}
                            <a href={BLOG_URL} target="_blank" rel="noreferrer" className={LINK}>
                                neural.y
                            </a>
                            , from paper breakdowns to experiments.
                        </p>
                        {/* What I'm building */}
                        <p>
                            Right now I&rsquo;m building <ResearchAgentLink />, a{' '}
                            <strong className={STRONG}>self-evolving agent</strong> that reads papers, connects them
                            into a knowledge graph, and keeps learning. 
                        </p>
                    </div>

                    {/* Now strip */}
                    {/* <p className="mt-5 border-l-2 border-gray-900 pl-3 text-sm text-gray-600 dark:border-neutral-100 dark:text-neutral-400">
                        <span className="font-semibold text-gray-900 dark:text-neutral-100">Now:</span>{' '}
                        backend (Java/Spring) @ Nielsen by day · ML papers &amp; experiments by night.
                    </p> */}

                    <div className="mt-6 flex flex-wrap gap-3">
                        <a
                            href="mailto:yashvi.sharma1204@gmail.com"
                            className="inline-flex items-center gap-2 rounded-full bg-gray-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-gray-700 dark:bg-neutral-100 dark:text-neutral-900 dark:hover:bg-neutral-300"
                        >
                            <Mail className="h-4 w-4" strokeWidth={1.75} />
                            Send an email
                        </a>
                        <a
                            href="https://linkedin.com/in/yashvisharma1204"
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-2 rounded-full border border-gray-200 px-4 py-2 text-sm font-medium text-gray-800 transition-colors hover:bg-gray-50 dark:border-neutral-700 dark:text-neutral-200 dark:hover:bg-neutral-800"
                        >
                            <Calendar className="h-4 w-4" strokeWidth={1.75} />
                            Connect on LinkedIn
                        </a>
                        <a
                            href="/resume.pdf"
                            target="_blank"
                            rel="noreferrer"
                            download
                            className="inline-flex items-center gap-2 rounded-full border border-gray-200 px-4 py-2 text-sm font-medium text-gray-800 transition-colors hover:bg-gray-50 dark:border-neutral-700 dark:text-neutral-200 dark:hover:bg-neutral-800"
                        >
                            <FileDown className="h-4 w-4" strokeWidth={1.75} />
                            Resume
                        </a>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center gap-2 text-sm">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-green-100 px-2.5 py-1 text-xs font-medium text-green-700 dark:bg-green-900/40 dark:text-green-300">
                            <span className="status-dot" aria-hidden="true" />
                            Open to
                        </span>
                        <span className="text-gray-600 dark:text-neutral-400">
                            research fellowships · ML internships · collaborations
                        </span>
                    </div>

                </section>

                {/* Tech Stack */}
                <Reveal className="mt-16">
                    <SectionLabel>Tech Stack</SectionLabel>
                    <p className={`mt-3 ${BODY}`}>The tools I reach for across research and side projects:</p>
                    <ul className="mt-4 flex flex-wrap gap-2">
                        {techStack.map((t) => (
                            <li key={t.label}>
                                <IconPill>
                                    {t.devicon ? (
                                        <DevIcon name={t.devicon} className="text-[15px]" />
                                    ) : (
                                        <t.lucide
                                            className="h-3.5 w-3.5 text-gray-600 dark:text-neutral-300"
                                            strokeWidth={1.75}
                                            aria-hidden="true"
                                        />
                                    )}
                                    {t.label}
                                </IconPill>
                            </li>
                        ))}
                    </ul>
                </Reveal>

                {/* Experience */}
                <Reveal className="mt-16">
                    <SectionLabel>Experience</SectionLabel>
                    <ul className="mt-4 divide-y divide-gray-100 dark:divide-neutral-800">
                        {experience.map((e) => (
                            <li key={`${e.org}-${e.role}`} className="flex gap-4 py-4 first:pt-0 last:pb-0">
                                <a
                                    href={e.href}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="h-11 w-11 shrink-0 overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-neutral-700"
                                >
                                    <img src={e.logo} alt={`${e.org} logo`} loading="lazy" className="h-full w-full object-cover" />
                                </a>
                                <div className="min-w-0 flex-1">
                                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5">
                                        <p className="text-[15px] font-semibold text-gray-900 dark:text-neutral-100">{e.org}</p>
                                        <p className="text-xs text-gray-500 dark:text-neutral-400">{e.period}</p>
                                    </div>
                                    <p className="text-sm font-medium text-gray-700 dark:text-neutral-300">{e.role}</p>
                                    <p className="mt-1 text-sm leading-relaxed text-gray-600 dark:text-neutral-400">{e.detail}</p>
                                </div>
                            </li>
                        ))}
                    </ul>
                </Reveal>

                {/* Open Source */}
                <Reveal className="mt-16">
                    <SectionLabel>Open Source</SectionLabel>
                    <p className={`mt-3 ${BODY}`}>Issues &amp; PRs I&rsquo;ve raised for open-source organizations:</p>

                    <ContributionHeatmap />

                    <ul className="mt-6 flex flex-col gap-2">
                        {openSourceContributions
                            .flatMap((org) => org.items.map((item) => ({ org, item })))
                            // Featured contributions (e.g. major PRs) go first.
                            .sort((a, b) => Number(Boolean(b.item.featured)) - Number(Boolean(a.item.featured)))
                            .map(({ org, item }) => (
                                <li key={item.id}>
                                    <a
                                        href={item.href}
                                        target="_blank"
                                        rel="noreferrer"
                                        className={`flex flex-wrap items-center gap-x-2 gap-y-1 rounded-lg border p-3 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-gray-500 ${
                                            item.featured
                                                ? 'border-gray-900 bg-gray-50 hover:bg-gray-100 dark:border-neutral-300 dark:bg-neutral-900 dark:hover:bg-neutral-800'
                                                : 'border-gray-200 hover:border-gray-400 dark:border-neutral-700 dark:hover:border-neutral-500'
                                        }`}
                                    >
                                        {org.avatar ? (
                                            <img
                                                src={org.avatar}
                                                alt=""
                                                loading="lazy"
                                                className="h-5 w-5 shrink-0 rounded-full object-cover"
                                            />
                                        ) : (
                                            <DevIcon name={org.devicon} className="shrink-0 text-[15px]" />
                                        )}
                                        <span className="shrink-0 text-sm font-semibold text-gray-900 dark:text-neutral-100">
                                            {org.org}
                                        </span>
                                        <span className="shrink-0 text-sm font-semibold text-gray-500 dark:text-neutral-400">
                                            {item.id}
                                        </span>
                                        <span
                                            className={`shrink-0 rounded-md px-1.5 py-0.5 text-[11px] font-medium ${
                                                item.state === 'merged'
                                                    ? 'bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300'
                                                    : item.state === 'approved'
                                                    ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/40 dark:text-yellow-300'
                                                    : 'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300'
                                            }`}
                                        >
                                            {item.kind} · {item.state.charAt(0).toUpperCase() + item.state.slice(1)}
                                        </span>
                                        {item.featured ? (
                                            <span className="shrink-0 rounded-md bg-gray-900 px-1.5 py-0.5 text-[11px] font-medium text-white dark:bg-neutral-100 dark:text-neutral-900">
                                                ★ Major PR
                                            </span>
                                        ) : null}
                                        <span className="w-full text-sm leading-snug text-gray-600 dark:text-neutral-400 sm:w-auto sm:flex-1">
                                            {item.title}
                                        </span>
                                    </a>
                                </li>
                            ))}
                    </ul>
                </Reveal>

                {/* Find me on */}
                <Reveal className="mt-16">
                    <SectionLabel>Find me on</SectionLabel>
                    <p className={`mt-3 ${BODY}`}>You can find me on the following platforms:</p>
                    <ul className="mt-4 flex flex-wrap gap-2">
                        {socials.map((s) => (
                            <li key={s.label}>
                                <a href={s.href} target="_blank" rel="noreferrer">
                                    <IconPill>
                                        <s.icon className="h-3.5 w-3.5" aria-hidden="true" />
                                        {s.label}
                                    </IconPill>
                                </a>
                            </li>
                        ))}
                    </ul>
                </Reveal>

                {/* Get in touch */}
                {/* <Reveal className="mt-16">
                    <SectionLabel>Get in touch</SectionLabel>
                    <address className={`mt-3 not-italic ${BODY}`}>
                        <p className="flex flex-wrap items-center gap-1.5">
                            You can reach me anytime at <CopyEmail />
                        </p>
                        <p className="mt-1.5">
                            Or connect with me on{' '}
                            <a href="https://linkedin.com/in/yashvisharma1204" target="_blank" rel="noreferrer" className={LINK}>
                                LinkedIn
                            </a>
                        </p>
                    </address>
                </Reveal> */}
            </main>

            {/* Footer */}
            <footer className="mx-auto flex max-w-4xl flex-col gap-2 border-t border-gray-100 px-6 py-8 text-sm text-gray-500 dark:border-neutral-800 dark:text-neutral-400 sm:flex-row sm:items-center sm:justify-between">
                <span className="inline-flex items-center gap-1.5">
                    © 2025 Built with{' '}
                    <Heart className="h-4 w-4 fill-red-500 text-red-500" aria-label="love" /> by Yashvi
                </span>
                <div className="flex flex-col gap-1 sm:items-end">
                    <a
                        href="https://github.com/yashvisharma1204"
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 underline decoration-gray-300 underline-offset-4 hover:text-gray-900 dark:decoration-neutral-600 dark:hover:text-neutral-200"
                    >
                        This website is open-source <GitFork className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                    <span className="text-xs text-gray-400 dark:text-neutral-600">
                        Last updated {__BUILD_DATE__}
                    </span>
                </div>
            </footer>
        </div>
    );
};

export default About;
