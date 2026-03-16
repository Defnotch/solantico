'use client'

import { motion } from 'framer-motion'

const services = [
  {
    title: 'Risk Assessments',
    description:
      'Identify vulnerabilities, prioritize risk, and receive a clear remediation roadmap tailored to your environment.',
  },
  {
    title: 'Cloud Security',
    description:
      'Secure Azure, AWS, and Microsoft 365 with configuration reviews, threat detection guidance, and security hardening.',
  },
  {
    title: 'Identity & Access',
    description:
      'Strengthen authentication, access control, and privileged access management across your organization.',
  },
  {
    title: 'Managed Monitoring',
    description:
      'Gain continuous visibility into threats with security monitoring, alerts, and actionable reporting.',
  },
  {
    title: 'Security Training',
    description:
      'Empower employees to recognize phishing, social engineering, and common cyber threats.',
  },
  {
    title: 'Incident Readiness',
    description:
      'Prepare your organization with incident response planning, containment strategies, and recovery guidance.',
  },
]

const steps = [
  {
    title: 'Assess',
    description:
      'Identify risks, vulnerabilities, and security gaps across your infrastructure, cloud, and identities.',
  },
  {
    title: 'Secure',
    description:
      'Implement practical protections that improve access control, visibility, and resilience without slowing your team down.',
  },
  {
    title: 'Monitor',
    description:
      'Maintain ongoing awareness with monitoring, reporting, and proactive threat detection guidance.',
  },
]

const blogPosts = [
  {
    title: 'How Small Businesses Can Strengthen Microsoft 365 Security',
    excerpt:
      'A practical guide to MFA, conditional access, email protection, and identity hardening for modern teams.',
    category: 'Microsoft 365 Security',
  },
  {
    title: 'Top Cloud Security Risks Growing Companies Should Fix First',
    excerpt:
      'Learn which cloud misconfigurations create the biggest exposure and how to reduce risk quickly.',
    category: 'Cloud Security',
  },
  {
    title: 'Why Identity Security Is the Foundation of Modern Cybersecurity',
    excerpt:
      'Explore how access control, privileged access, and stronger authentication protect your business.',
    category: 'Identity & Access',
  },
]

const trustBadges = [
  'Trusted by modern businesses',
  'Practical security guidance',
  'Cloud-first protection',
]

const certifications = ['CompTIA Security+', 'Microsoft Azure', 'AWS Cloud Security']

const clientLogos = ['Startups', 'Professional Services', 'Healthcare', 'eCommerce', 'SMBs']

const particles = [
  { top: '18%', left: '12%', delay: 0 },
  { top: '28%', left: '72%', delay: 2 },
  { top: '52%', left: '22%', delay: 4 },
  { top: '44%', left: '84%', delay: 1 },
  { top: '68%', left: '58%', delay: 3 },
  { top: '74%', left: '14%', delay: 5 },
]

function isValidCard(item: { title: string; description: string }) {
  return Boolean(item?.title && item?.description)
}

function isValidBlogPost(item: { title: string; excerpt: string; category: string }) {
  return Boolean(item?.title && item?.excerpt && item?.category)
}

const validServices = services.filter(isValidCard)
const validSteps = steps.filter(isValidCard)
const validBlogPosts = blogPosts.filter(isValidBlogPost)

export default function HomePage() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-neutral-950 text-white">
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <motion.div
          className="absolute left-[-10%] top-[-5%] h-[28rem] w-[28rem] rounded-full bg-[#800020]/20 blur-3xl"
          animate={{ x: [0, 40, -10, 0], y: [0, 20, -30, 0], scale: [1, 1.08, 0.96, 1] }}
          transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute right-[-10%] top-[10%] h-[24rem] w-[24rem] rounded-full bg-[#5c0016]/20 blur-3xl"
          animate={{ x: [0, -35, 15, 0], y: [0, -25, 25, 0], scale: [1, 0.95, 1.1, 1] }}
          transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute left-[18%] top-[20%] h-[20rem] w-[20rem] rounded-full bg-[#a11d3f]/10 blur-3xl"
          animate={{ x: [0, 20, -20, 0], y: [0, 35, -15, 0], opacity: [0.45, 0.7, 0.5, 0.45] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute inset-0 opacity-[0.08]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.12) 1px, transparent 1px)',
            backgroundSize: '72px 72px',
          }}
          animate={{ backgroundPosition: ['0px 0px', '72px 36px', '0px 0px'] }}
          transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
        />
        {particles.map((particle, index) => (
          <motion.div
            key={`${particle.top}-${particle.left}-${index}`}
            className="absolute h-2 w-2 rounded-full bg-[#d08aa0]/70 shadow-[0_0_18px_rgba(208,138,160,0.45)]"
            style={{ top: particle.top, left: particle.left }}
            animate={{ y: [0, -14, 0], opacity: [0.2, 0.9, 0.2], scale: [0.8, 1.2, 0.8] }}
            transition={{ duration: 6, repeat: Infinity, delay: particle.delay, ease: 'easeInOut' }}
          />
        ))}
        <svg className="absolute inset-0 h-full w-full opacity-[0.12]" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <line x1="12" y1="18" x2="22" y2="52" stroke="#d08aa0" strokeWidth="0.15" />
          <line x1="22" y1="52" x2="58" y2="68" stroke="#d08aa0" strokeWidth="0.15" />
          <line x1="58" y1="68" x2="84" y2="44" stroke="#d08aa0" strokeWidth="0.15" />
          <line x1="72" y1="28" x2="84" y2="44" stroke="#d08aa0" strokeWidth="0.15" />
          <line x1="12" y1="18" x2="72" y2="28" stroke="#d08aa0" strokeWidth="0.15" />
          <line x1="14" y1="74" x2="22" y2="52" stroke="#d08aa0" strokeWidth="0.15" />
        </svg>
        <motion.div
          className="absolute inset-x-0 top-0 h-[36rem] bg-gradient-to-b from-[#800020]/12 via-transparent to-transparent"
          animate={{ opacity: [0.35, 0.6, 0.35] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute left-1/2 top-24 h-px w-[60%] -translate-x-1/2 bg-gradient-to-r from-transparent via-[#d08aa0]/40 to-transparent"
          animate={{ opacity: [0.15, 0.5, 0.15], scaleX: [0.92, 1, 0.92] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>

      <header className="sticky top-0 z-20 border-b border-white/10 bg-neutral-950/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white/10 text-sm font-bold">
              S
            </div>
            <div>
              <div className="text-xl font-semibold tracking-tight text-[#800020]">Solantico</div>
              <div className="text-xs uppercase tracking-[0.22em] text-neutral-400">
                Cybersecurity Services
              </div>
            </div>
          </div>

          <nav className="hidden items-center gap-8 text-sm text-neutral-300 md:flex">
            <a href="#services" className="hover:text-white">Services</a>
            <a href="#how" className="hover:text-white">How it works</a>
            <a href="#about" className="hover:text-white">About</a>
            <a href="#blog" className="hover:text-white">Blog</a>
            <a href="#contact" className="hover:text-white">Contact</a>
          </nav>

          <a
            href="#contact"
            className="rounded-2xl bg-[#800020] px-4 py-2 text-sm font-medium text-white transition hover:bg-[#6b001a]"
          >
            Book consultation
          </a>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <h1 className="text-5xl font-semibold leading-tight md:text-6xl">
              Solantico — Cybersecurity for modern businesses.
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-neutral-300">
              Solantico helps organizations reduce cyber risk with cloud security,
              identity protection, vulnerability assessments, and managed monitoring
              designed for modern teams.
            </p>

            <div className="mt-6 flex flex-wrap gap-3 text-xs font-medium">
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-neutral-300">Cloud Security</span>
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-neutral-300">Identity Access Management</span>
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-neutral-300">Threat Monitoring</span>
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#contact"
                className="rounded-2xl bg-[#800020] px-6 py-3 font-medium text-white transition hover:bg-[#6b001a]"
              >
                Get Started
              </a>

              <a
                href="#services"
                className="rounded-2xl border border-white/20 px-6 py-3 transition hover:border-white/40"
              >
                Explore Services
              </a>
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur">
            <div className="text-sm text-neutral-400">Security overview</div>
            <div className="mt-2 text-xl font-semibold">Cloud & Identity Protection</div>

            <div className="mt-6 space-y-4">
              <div className="rounded-xl bg-neutral-900 p-4">
                <div className="flex justify-between text-sm">
                  <span className="text-neutral-400">Identity controls</span>
                  <span>84%</span>
                </div>
                <div className="mt-3 h-2 rounded-full bg-neutral-800">
                  <div className="h-2 w-[84%] rounded-full bg-[#800020]" />
                </div>
              </div>

              <div className="rounded-xl bg-neutral-900 p-4">
                <div className="flex justify-between text-sm">
                  <span className="text-neutral-400">Cloud visibility</span>
                  <span>76%</span>
                </div>
                <div className="mt-3 h-2 rounded-full bg-neutral-800">
                  <div className="h-2 w-[76%] rounded-full bg-[#800020]" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-6">
        <div className="flex flex-wrap gap-3">
          {trustBadges.map((badge) => (
            <div
              key={badge}
              className="rounded-full border border-[#800020]/25 bg-[#800020]/10 px-4 py-2 text-sm font-medium text-[#e1b2c0]"
            >
              {badge}
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-8">
        <div className="rounded-3xl border border-white/10 bg-neutral-900/50 p-6 backdrop-blur">
          <div className="text-sm font-semibold uppercase tracking-[0.2em] text-neutral-400">
            Certifications & Platforms
          </div>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {certifications.map((cert) => (
              <div
                key={cert}
                className="rounded-2xl border border-white/10 bg-neutral-950 px-4 py-4 text-center font-medium text-neutral-200"
              >
                {cert}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-10 pt-2">
        <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
          <div className="text-sm font-semibold uppercase tracking-[0.2em] text-neutral-400">
            Trusted by modern businesses
          </div>
          <div className="mt-5 grid grid-cols-2 gap-4 md:grid-cols-5">
            {clientLogos.map((logo) => (
              <div
                key={logo}
                className="flex items-center justify-center rounded-2xl border border-white/10 bg-neutral-950 px-4 py-5 text-sm font-semibold text-neutral-300"
              >
                {logo}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="services" className="mx-auto max-w-7xl px-6 py-20">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-semibold">Cybersecurity services</h2>
          <p className="mt-4 text-neutral-300">
            Solantico provides practical cybersecurity services designed for
            modern organizations that need strong protection without enterprise complexity.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {validServices.map((service) => (
            <div
              key={service.title}
              className="rounded-3xl border border-white/10 bg-neutral-900 p-6 transition hover:border-[#800020]/60"
            >
              <h3 className="text-xl font-semibold">{service.title}</h3>
              <p className="mt-3 leading-7 text-neutral-300">{service.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="how" className="border-y border-white/10 bg-neutral-900/40">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <h2 className="text-3xl font-semibold">How Solantico works</h2>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {validSteps.map((step, i) => (
              <div
                key={step.title}
                className="rounded-3xl border border-white/10 bg-neutral-950 p-6"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#800020] font-semibold">
                  0{i + 1}
                </div>
                <h3 className="mt-4 text-xl font-semibold">{step.title}</h3>
                <p className="mt-2 text-neutral-300">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="mx-auto max-w-7xl px-6 py-20">
        <div className="max-w-3xl rounded-3xl border border-white/10 bg-neutral-900/60 p-8 backdrop-blur">
          <h2 className="text-3xl font-semibold">About Solantico</h2>
          <p className="mt-4 leading-8 text-neutral-300">
            Solantico is a modern cybersecurity company focused on helping growing businesses
            protect cloud environments, identities, and core operations with practical,
            business-friendly security services.
          </p>
        </div>
      </section>

      <section id="blog" className="border-y border-white/10 bg-neutral-900/40">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-semibold">Security insights from Solantico</h2>
            <p className="mt-4 leading-8 text-neutral-300">
              Explore practical cybersecurity guidance designed to help modern businesses improve security,
              reduce risk, and make smarter decisions.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {validBlogPosts.map((post) => (
              <article
                key={post.title}
                className="rounded-3xl border border-white/10 bg-neutral-900 p-6 transition hover:border-[#800020]/60"
              >
                <div className="inline-flex rounded-full bg-[#800020]/15 px-3 py-1 text-xs font-medium text-[#d08aa0]">
                  {post.category}
                </div>

                <h3 className="mt-4 text-xl font-semibold leading-8">{post.title}</h3>
                <p className="mt-3 leading-7 text-neutral-300">{post.excerpt}</p>
                <a
                  href="#contact"
                  className="mt-6 inline-block text-sm font-medium text-[#d08aa0] transition hover:text-white"
                >
                  Read more →
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-4xl font-semibold">Ready to improve your security posture?</h2>
            <p className="mt-4 leading-8 text-neutral-300">
              Schedule a consultation to review your environment and identify
              the most important security improvements for your business.
            </p>
          </div>

          <form className="grid gap-4 rounded-3xl border border-white/10 bg-neutral-900 p-6">
            <input
              placeholder="Your Name"
              className="rounded-xl border border-white/10 bg-neutral-950 px-4 py-3"
            />
            <input
              placeholder="Company"
              className="rounded-xl border border-white/10 bg-neutral-950 px-4 py-3"
            />
            <input
              placeholder="Email"
              className="rounded-xl border border-white/10 bg-neutral-950 px-4 py-3"
            />
            <textarea
              placeholder="Tell us about your security needs"
              className="min-h-[120px] rounded-xl border border-white/10 bg-neutral-950 px-4 py-3"
            />
            <button className="mt-2 rounded-xl bg-[#800020] px-6 py-3 font-medium text-white transition hover:bg-[#6b001a]">
              Request Consultation
            </button>
          </form>
        </div>
      </section>
    </div>
  )
}
