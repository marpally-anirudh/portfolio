import { ChatWidget } from './components/ChatWidget';
import heroPhoto from '../photo-removebg-preview.png';

function IconMail() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
      <polyline points="22,6 12,13 2,6" />
    </svg>
  );
}

function IconPhone() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

function IconGithub() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
    </svg>
  );
}

function IconLinkedIn() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function IconHF() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
      <path
        fill="currentColor"
        d="M8.5 10.5c0-.8.7-1.5 1.5-1.5s1.5.7 1.5 1.5-.7 1.5-1.5 1.5-1.5-.7-1.5-1.5zm5 0c0-.8.7-1.5 1.5-1.5s1.5.7 1.5 1.5-.7 1.5-1.5 1.5-1.5-.7-1.5-1.5z"
      />
      <path stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" d="M9 14c1 1.2 2.2 1.8 3.5 1.8S15 15.2 16 14" />
    </svg>
  );
}

const EXPERIENCE = [
  'Architected event-driven microservices using Spring Boot and Apache Kafka, processing high-volume real-time events with asynchronous messaging patterns for mission-critical railroad operations.',
  'Designed ML-powered Smart ETA prediction platform that replaced legacy systems, improving train arrival forecast accuracy by 35% through real-time data pipelines and predictive analytics.',
  'Built resilient REST APIs using Spring Boot with circuit breakers, load balancing, and retry mechanisms to ensure fault-tolerant cross-system communication and high availability.',
  'Led Java version modernization from Java 8 to Java 17, modernizing 200+ services while increasing code coverage from around 60% to above 90% and maintaining zero-downtime deployment.',
  'Enhanced security & compliance by remediating 100+ critical vulnerabilities through dependency management, implementing secrets management best practices, and strengthening application security posture.',
  'Drove testing excellence by implementing comprehensive unit and integration tests achieving 90% code coverage, enforcing mutation testing thresholds of 85%+, and reducing production defects by 80%.',
];

const SKILLS: { title: string; items: string[] }[] = [
  {
    title: 'Languages & frameworks',
    items: ['Java (8–17)', 'Spring Boot', 'Spring Data JPA', 'Hibernate', 'REST APIs'],
  },
  {
    title: 'Databases',
    items: ['Oracle', 'MySQL', 'Query optimization', 'Indexing', 'Stored procedures'],
  },
  {
    title: 'Messaging & events',
    items: ['Apache Kafka', 'Asynchronous processing'],
  },
  {
    title: 'Testing & quality',
    items: ['JUnit 5', 'Mockito', 'SonarQube', 'PITest'],
  },
  {
    title: 'DevOps & CI/CD',
    items: ['Git', 'Maven', 'GitHub Actions', 'Jenkins', 'Docker', 'SonarQube'],
  },
  {
    title: 'ML & data science',
    items: ['PyTorch', 'Hugging Face', 'Transformer training', 'Predictive analytics integration'],
  },
  {
    title: 'Other',
    items: ['Agile (Scrum)', 'JIRA', 'System design'],
  },
];

export default function App() {
  return (
    <>
      <div className="backdrop scanlines" aria-hidden>
        <div className="backdrop-mesh" />
        <div className="backdrop-noise" />
        <div className="grid-overlay" />
        <div className="floating-orbs floating-orbs--a" />
        <div className="floating-orbs floating-orbs--b" />
        <div className="floating-orbs floating-orbs--c" />
      </div>

      <div className="wrap">
        <header className="nav">
          <div className="nav-brand-wrap">
            <span className="brand-terminal" aria-hidden>
              ~/dev
            </span>
            <span className="brand">{'{'} anirudh.dev {'}'}</span>
          </div>
          <nav className="nav-links" aria-label="Page sections">
            <a href="#summary">Summary</a>
            <a href="#experience">Experience</a>
            <a href="#projects">Projects</a>
            <a href="#skills">Skills</a>
            <a href="#education">Education</a>
          </nav>
        </header>

        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-badge">
            <span className="hero-badge-dot" />
            Open to backend & ML roles
          </div>
          <div className="hero-head">
            <div className="hero-head-main">
              <h1 id="hero-title">
                <span className="gradient-name">Marpally Anirudh</span>
              </h1>
            </div>
            <div className="hero-photo-wrap">
              <div className="hero-photo-ring">
                <img
                  src={heroPhoto}
                  alt="Portrait of Marpally Anirudh"
                  className="hero-photo"
                  width={158}
                  height={158}
                  decoding="async"
                />
              </div>
            </div>
          </div>
          <p className="hero-sub">
            I build production-grade Java backends at scale—Spring Boot microservices, Kafka-driven event pipelines,
            and hardened REST APIs—for railroad-scale systems. In parallel, I pursue applied machine learning research,
            focusing on LLM optimization and mathematical reasoning. I combine rigorous systems design with mathematical
            depth to solve complex problems at the intersection of distributed systems and machine learning.
          </p>
          <div className="hero-code hero-code--animated" aria-hidden>
            <div className="hero-code__titlebar">
              <span className="hero-code__dots" />
              <span className="hero-code__fname">PortfolioKernel.java</span>
              <span className="hero-code__badge">● LIVE</span>
            </div>
            <pre className="hero-code__pre">
              <code>
                <span className="syntax-k">public final class</span> <span className="syntax-t">PortfolioKernel</span> {'{'}
                {'\n'}
                {'  '}
                {'\n'}
                {'  '}
                <span className="syntax-k">public static void</span> <span className="syntax-f">main</span>(
                <span className="syntax-t">String</span>[] args) {'{'}
                {'\n'}
                {'    '}
                <span className="syntax-c">// BACKEND SYSTEMS: Mission-Critical Scale</span>
                {'\n'}
                {'    '}
                <span className="syntax-k">var</span> backend = <span className="syntax-k">new</span>{' '}
                <span className="syntax-t">Stack</span>(
                <span className="syntax-s">&quot;Spring Boot&quot;</span>, <span className="syntax-s">&quot;Kafka&quot;</span>,{' '}
                <span className="syntax-s">&quot;Oracle&quot;</span>, <span className="syntax-s">&quot;Docker&quot;</span>,{' '}
                <span className="syntax-s">&quot;CI/CD&quot;</span>);{'\n'}
                {'    '}
                backend.<span className="syntax-f">runProduction</span>();{'    '}
                <span className="syntax-c">// 99.9% uptime | 50K+ events/day | UPRR-scale</span>
                {'\n'}
                {'    '}
                {'\n'}
                {'    '}
                <span className="syntax-c">// RESEARCH &amp; ML: Applied Innovation</span>
                {'\n'}
                {'    '}
                <span className="syntax-k">var</span> research = <span className="syntax-k">new</span>{' '}
                <span className="syntax-t">Stack</span>(
                <span className="syntax-s">&quot;PyTorch&quot;</span>, <span className="syntax-s">&quot;Hugging Face&quot;</span>,{' '}
                <span className="syntax-s">&quot;Math Reasoning&quot;</span>);{'\n'}
                {'    '}
                research.<span className="syntax-f">experimentWith</span>(
                <span className="syntax-s">&quot;LLMs&quot;</span>);{'  '}
                <span className="syntax-c">// TeLLaMA | Predictive analytics</span>
                {'\n'}
                {'    '}
                {'\n'}
                {'    '}
                <span className="syntax-c">// INTEGRATION: Bridging Java Systems &amp; AI</span>
                {'\n'}
                {'    '}
                backend.<span className="syntax-f">integrateWith</span>(research);{'  '}
                <span className="syntax-c">// Smart ETA | Intelligent pipelines</span>
                {'\n'}
                {'  '}
                {'}'}
                {'\n'}
                {'}'}
              </code>
            </pre>
          </div>
          <div className="tech-row" aria-label="Core stack">
            {['Java', 'Spring Boot', 'Kafka', 'Oracle / MySQL', 'Docker & CI'].map((t) => (
              <span key={t} className="tech-pill">
                {t}
              </span>
            ))}
          </div>
          <div className="contact-row">
            <a href="mailto:anirudh.marpally.diat@gmail.com">
              <IconMail /> Email
            </a>
            <a href="tel:+917993124879">
              <IconPhone /> +91 79931 24879
            </a>
            <a href="https://github.com/marpally-anirudh" target="_blank" rel="noreferrer">
              <IconGithub /> GitHub
            </a>
            <a href="https://www.linkedin.com/in/anirudh-marpally" target="_blank" rel="noreferrer">
              <IconLinkedIn /> LinkedIn
            </a>
            <a href="https://huggingface.co/anirudhmarpally" target="_blank" rel="noreferrer">
              <IconHF /> Hugging Face
            </a>
          </div>
        </section>

        <section id="summary" aria-labelledby="summary-heading">
          <p className="section-title">Overview</p>
          <h2 className="section-head" id="summary-heading">
            Profile Summary
          </h2>
          <div className="card card--lift">
            <p className="summary-text">
              Java-focused backend engineer with 4+ years building enterprise microservices, APIs, and event-driven
              systems for mission-critical programs (Union Pacific Railroad via Concentrix Catalyst). Strong in Spring
              Boot, Kafka, data-layer performance, testing discipline, and CI/CD quality gates. Complements core Java
              delivery with hands-on LLM and transformer work—pairing robust backend engineering with applied AI so
              production systems can integrate predictive and language-model capabilities responsibly.
            </p>
          </div>
        </section>

        <section id="experience" aria-labelledby="exp-heading">
          <p className="section-title">Work</p>
          <h2 className="section-head" id="exp-heading">
            Experience
          </h2>
          <div className="card card--lift">
            <div className="exp-meta">
              <strong>Junior Software Engineer</strong> — March 2022 – Present
              <br />
              Concentrix Catalyst · Client: Union Pacific Railroad (UPRR)
            </div>
            <ul className="bullet-list">
              {EXPERIENCE.map((line) => (
                <li key={line.slice(0, 48)}>{line}</li>
              ))}
            </ul>
          </div>
        </section>

        <section id="projects" aria-labelledby="proj-heading">
          <p className="section-title">Builds</p>
          <h2 className="section-head" id="proj-heading">
            Selected projects
          </h2>
          <div className="project-grid">
            <article className="card card--lift project-card">
              <h3>Reasoning-based LLM · mathematical understanding</h3>
              <p className="project-status">Oct 2025 — present · active prototype</p>
              <p className="project-label">What</p>
              <p>
                Experimental pipeline for multi-step math reasoning (secondary-level scope), emphasizing structured
                solutions and checkable intermediate steps instead of answer-only pattern matching.
              </p>
              <p className="project-label">Why</p>
              <p>
                Improve reliability for LLM-assisted STEM tutoring and assessment by grounding generations in explicit
                reasoning traces aligned with curriculum-style problems.
              </p>
              <p className="project-label">Next</p>
              <p>
                Broader fine-tuning and benchmark-style evaluation across numerical and logical tasks; tighter
                verification hooks on intermediate steps.
              </p>
            </article>

            <article className="card card--lift project-card">
              <h3>TeLLaMA · Telugu language model</h3>
              <p className="project-status">Aug 2025 — May 2026 · training complete; evaluation & demos</p>
              <div className="project-links">
                <a href="https://github.com/marpally-anirudh/telugu-gpt" target="_blank" rel="noreferrer">
                  GitHub →
                </a>
                <a href="https://huggingface.co/spaces/anirudhmarpally/TeLLaMA" target="_blank" rel="noreferrer">
                  Live demo →
                </a>
              </div>
              <p className="project-label">What</p>
              <p>
                From-scratch GPT-style decoder for Telugu with custom BPE tokenizer, PyTorch training loop, and
                checkpoints tuned for low-resource, morphologically rich text.
              </p>
              <p className="project-label">Why</p>
              <p>
                Reduce the tooling gap for Telugu in generative NLP and ship a reproducible base for downstream Telugu
                NLP and interactive demos.
              </p>
              <p className="project-label">Next</p>
              <p>
                Held-out perplexity and generation-quality benchmarks; larger corpora; optional APIs for writers and
                educators.
              </p>
            </article>

            <article className="card card--lift project-card">
              <h3>Cineworld · movie booking platform</h3>
              <p className="project-status">Portfolio demo · Spring Boot + React</p>
              <div className="project-links">
                <a href="https://github.com/marpally-anirudh/cineworld" target="_blank" rel="noreferrer">
                  GitHub →
                </a>
                <a href="https://cineworld-web.onrender.com/" target="_blank" rel="noreferrer">
                  Live demo →
                </a>
              </div>
              <p>
                Full-stack recruiter-facing demo: REST API with JPA and transactional seat booking, React + TypeScript
                SPA with seat map and filters, Dockerized services, deployed API on Render plus static Vite build with
                environment-driven API base URL.
              </p>
            </article>

            <article className="card card--lift project-card">
              <h3>Educational center · course management</h3>
              <p className="project-status">Aug 2022 — Sep 2022</p>
              <p>
                Spring Boot and Spring Data JPA domain model for courses, instructors, and students with relationship
                mappings and service-layer validation.
              </p>
              <p>
                Optimised SQL and JPA access paths — fetch strategies and index-aware queries — for list/search and admin
                CRUD on Oracle-class schemas.
              </p>
              <p>
                Layered services and DTO-oriented REST boundaries for stable administrative workflows and clearer
                validation and error handling on CRUD screens.
              </p>
            </article>
          </div>
        </section>

        <section id="skills" aria-labelledby="skills-heading">
          <p className="section-title">Stack</p>
          <h2 className="section-head" id="skills-heading">
            Technical skills
          </h2>
          <div className="card card--lift">
            <div className="skill-groups">
              {SKILLS.map((g) => (
                <div key={g.title} className="skill-group">
                  <h4>{g.title}</h4>
                  <div className="skill-tags">
                    {g.items.map((s) => (
                      <span key={s}>{s}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="education" aria-labelledby="edu-heading">
          <p className="section-title">Background</p>
          <h2 className="section-head" id="edu-heading">
            Education & highlights
          </h2>
          <div className="card card--lift" style={{ marginBottom: '1.25rem' }}>
            <table className="edu-table">
              <thead>
                <tr>
                  <th>Degree</th>
                  <th>Institution</th>
                  <th>Result</th>
                  <th>Year</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>M.Tech · Modelling & simulation</td>
                  <td>DIAT, Pune</td>
                  <td>7.07 CGPA</td>
                  <td>2026</td>
                </tr>
                <tr>
                  <td>B.Tech · Electrical engineering</td>
                  <td>Vardhaman College of Engineering</td>
                  <td>7.87 CGPA</td>
                  <td>2022</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="card card--lift">
            <ul className="highlights">
              <li>GATE 2022 · Electrical Engineering (EE): score 357.</li>
              <li>GATE 2022 · Electronics & Communication (EC): score 333.</li>
              <li>
                Presented paper “Regenerative Braking Systems in Electric Vehicle” at RTPEE–2022, SSN College of
                Engineering.
              </li>
            </ul>
          </div>
        </section>

        <footer className="footer-strip">
          <p>
            © {new Date().getFullYear()} Marpally Anirudh · Built with React & Vite ·
            <a href="mailto:anirudh.marpally.diat@gmail.com"> Get in touch</a>
          </p>
        </footer>
      </div>
      <ChatWidget />
    </>
  );
}
