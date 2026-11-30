import Image from "next/image";

export default function Home() {
  return (
    <>
      {/* ── Nav ─────────────────────────────────────────────── */}
      <nav className="nav">
        <div className="nav-logo">JH</div>
        <ul className="nav-links">
          <li><a href="#about">About</a></li>
          <li><a href="#work">Work</a></li>
          <li><a href="#career">Career</a></li>
          <li>
            <a
              className="nav-cta"
              href="https://www.linkedin.com/in/jeff-hall-io"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn ↗
            </a>
          </li>
        </ul>
      </nav>

      {/* ── Hero ────────────────────────────────────────────── */}
      <section className="hero">
        <div className="hero-bg">
          <div className="hero-dots" />
          <div className="hero-glow" />
          <div className="hero-glow-2" />
        </div>

        <div className="container hero-content">
          <p className="hero-eyebrow animate-fade-up delay-1">
            Salt Lake City, UT · Open to executive opportunities
          </p>

          <h1 className="hero-name animate-fade-up delay-2">
            Jeff<br />
            <span>Hall.</span>
          </h1>

          <p className="hero-tagline animate-fade-up delay-3">
            Enterprise data foundations that enable AI-powered transformation —
            replacing legacy platforms, closing virtuous data loops, and turning
            analytics into measurable company growth.
          </p>

          <div className="hero-roles animate-fade-up delay-4">
            <span className="hero-role">Data & Analytics Executive</span>
            <span className="hero-role-dot" />
            <span className="hero-role">AI Platform Builder</span>
            <span className="hero-role-dot" />
            <span className="hero-role">Platform Architect</span>
            <span className="hero-role-dot" />
            <span className="hero-role">3× Ironman</span>
          </div>

          <div className="hero-actions animate-fade-up delay-5">
            <a className="btn-primary" href="#work">
              View My Work ↓
            </a>
            <a
              className="btn-secondary"
              href="https://www.linkedin.com/in/jeff-hall-io"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn Profile ↗
            </a>
            <a
              className="btn-secondary"
              href="mailto:jeffhallj@gmail.com"
            >
              Get in Touch
            </a>
          </div>
        </div>

        <div className="hero-scroll animate-fade-up delay-6">
          <span className="hero-scroll-text">Scroll</span>
          <div className="hero-scroll-line" />
        </div>
      </section>

      {/* ── Metrics Strip ───────────────────────────────────── */}
      <section className="metrics-strip">
        <div className="container">
          <div className="metrics-grid">
            <div className="metric-item">
              <div className="metric-value">$444K+</div>
              <div className="metric-label">Annual savings delivered</div>
            </div>
            <div className="metric-item">
              <div className="metric-value">250+</div>
              <div className="metric-label">Hotel deployments</div>
            </div>
            <div className="metric-item">
              <div className="metric-value">100+</div>
              <div className="metric-label">Engineers led</div>
            </div>
            <div className="metric-item">
              <div className="metric-value">2</div>
              <div className="metric-label">Patents filed</div>
            </div>
            <div className="metric-item">
              <div className="metric-value">25+</div>
              <div className="metric-label">Years in engineering</div>
            </div>
          </div>
        </div>
      </section>

      {/* ── About ───────────────────────────────────────────── */}
      <section className="section" id="about">
        <div className="container">
          <p className="section-label">01 — About</p>
          <div className="about-grid">
            <div>
              <h2 className="section-title" style={{ marginBottom: 32 }}>
                I build platforms that give humans
                <span style={{ color: 'var(--accent)' }}> leverage.</span>
              </h2>

              <p className="about-body">
                Every meaningful transformation starts with the same foundation: trustworthy,
                unified data. I build enterprise data platforms — the kind that collapse silos,
                eliminate vendor dependency, and give organizations a single source of truth across
                every domain. At <strong>WeLink</strong>, that foundation powered the replacement
                of <strong>four major SaaS platforms</strong> (Salesforce, HubSpot, Twilio,
                NICE xOne) with internally built, AI-augmented systems — saving
                <strong> $300K/yr on Salesforce alone</strong>, <strong>$444K+/yr total</strong>,
                and cutting AWS infrastructure spend by <strong>35%</strong>, while augmenting
                IT teams with AI agents and giving the business capabilities no vendor could match.
              </p>

              <p className="about-body">
                AI is the multiplier. At <strong>jeffe.ai</strong>, I&apos;m industrializing
                generative and agentic AI — deploying autonomous agents that act on data, not
                just surface it. The result is a virtuous cycle: better data enables smarter AI,
                smarter AI surfaces better decisions, better decisions generate richer data. When
                that loop is closed against company growth objectives, the platform stops being an
                IT asset and becomes a competitive engine.
              </p>

              <p className="about-body">
                I believe the best engineering leaders know when to build and when to buy,
                always measure success by business impact — not lines of code — and build
                cultures where teams can move fast without breaking things that matter.
              </p>

              <div className="about-pillars">
                <div className="pillar">
                  <span className="pillar-icon">01</span>
                  <div>
                    <div className="pillar-title">Data as foundation</div>
                    <div className="pillar-desc">AI without unified, trusted data is noise. The platform starts with the data layer — governance, pipelines, and a single source of truth.</div>
                  </div>
                </div>
                <div className="pillar">
                  <span className="pillar-icon">02</span>
                  <div>
                    <div className="pillar-title">AI as the multiplier</div>
                    <div className="pillar-desc">The right AI layer turns a data platform into a decision engine — replacing expensive vendors and surfacing insights that compound over time.</div>
                  </div>
                </div>
                <div className="pillar">
                  <span className="pillar-icon">03</span>
                  <div>
                    <div className="pillar-title">Virtuous cycles close the loop</div>
                    <div className="pillar-desc">Better data → smarter AI → better decisions → richer data. When this loop is tied to company objectives, the platform becomes a growth engine.</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="about-sidebar">
              {/* Wood-framed portrait */}
              <div style={{
                padding: 22,
                marginBottom: 14,
                borderRadius: 6,
                background: `
                  repeating-linear-gradient(
                    91deg,
                    rgba(0,0,0,0) 0px, rgba(0,0,0,0) 3px,
                    rgba(0,0,0,0.07) 3px, rgba(0,0,0,0.07) 4px,
                    rgba(0,0,0,0) 4px, rgba(0,0,0,0) 8px,
                    rgba(255,255,255,0.04) 8px, rgba(255,255,255,0.04) 9px,
                    rgba(0,0,0,0) 9px, rgba(0,0,0,0) 14px,
                    rgba(0,0,0,0.05) 14px, rgba(0,0,0,0.05) 15px
                  ),
                  linear-gradient(
                    148deg,
                    #9A6228 0%,
                    #7A4018 10%,
                    #B07A38 22%,
                    #5A2E0A 34%,
                    #9A6228 46%,
                    #7A4018 58%,
                    #B07A38 70%,
                    #5A2E0A 82%,
                    #9A6228 100%
                  )
                `,
                boxShadow: `
                  0 20px 56px rgba(0,0,0,0.88),
                  0 6px 16px rgba(0,0,0,0.55),
                  inset 0 3px 1px rgba(255,255,255,0.30),
                  inset 3px 0 1px rgba(255,255,255,0.18),
                  inset 0 -4px 1px rgba(0,0,0,0.60),
                  inset -4px 0 1px rgba(0,0,0,0.50)
                `,
              }}>
                {/* Thin gold inner bead — classic framing detail */}
                <div style={{
                  padding: 3,
                  borderRadius: 3,
                  background: 'linear-gradient(135deg, #d4a012 0%, #8a6008 40%, #c8940e 60%, #7a5006 100%)',
                  boxShadow: 'inset 0 1px 3px rgba(0,0,0,0.5), 0 1px 0 rgba(255,255,255,0.15)',
                }}>
                  {/* Off-white beige mat board with bevel */}
                <div style={{
                  padding: 22,
                  borderRadius: 2,
                  background: '#ede5d0',
                  boxShadow: `
                    inset 0 2px 3px rgba(255,255,255,0.80),
                    inset 2px 0 3px rgba(255,255,255,0.55),
                    inset 0 -2px 4px rgba(0,0,0,0.20),
                    inset -2px 0 4px rgba(0,0,0,0.16)
                  `,
                }}>
                  {/* Photo fills container edge-to-edge — aspect ratio scales with width */}
                  <div style={{ position: 'relative', overflow: 'hidden', borderRadius: 1, aspectRatio: '3/4', background: '#f5ede0' }}>
                    <Image
                      src="/jeff-portrait-v2.png"
                      alt="Jeff Hall"
                      fill
                      sizes="(max-width: 600px) 80vw, (max-width: 900px) 50vw, 320px"
                      style={{
                        objectFit: 'cover',
                        objectPosition: 'center 8%',
                      }}
                      priority
                    />
                    {/* Bevel overlay — inset shadow simulates mat cutout edge on all 4 sides */}
                    <div style={{
                      position: 'absolute',
                      inset: 0,
                      pointerEvents: 'none',
                      boxShadow: `
                        inset 0 7px 12px rgba(0,0,0,0.45),
                        inset 7px 0 12px rgba(0,0,0,0.35),
                        inset 0 -7px 12px rgba(255,255,255,0.55),
                        inset -7px 0 12px rgba(255,255,255,0.45)
                      `,
                    }} />
                  </div>
                </div>
                </div>
              </div>
              <div className="about-card">
                <div className="about-card-header">Profile</div>
                <div className="about-card-body">
                  <div className="about-stat-row">
                    <span className="about-stat-key">Location</span>
                    <span className="about-stat-val">Salt Lake City, UT</span>
                  </div>
                  <div className="about-stat-row">
                    <span className="about-stat-key">Current role</span>
                    <span className="about-stat-val">Founder, jeffe.ai</span>
                  </div>
                  <div className="about-stat-row">
                    <span className="about-stat-key">Also at</span>
                    <span className="about-stat-val">Sr. Director, WeLink</span>
                  </div>
                  <div className="about-card-divider" />
                  <div className="about-stat-row">
                    <span className="about-stat-key">MBA</span>
                    <span className="about-stat-val">Rutgers University</span>
                  </div>
                  <div className="about-stat-row">
                    <span className="about-stat-key">Finance · Strategy · Stats</span>
                    <span className="about-stat-val">2008–2009</span>
                  </div>
                  <div className="about-card-divider" />
                  <div className="about-stat-row">
                    <span className="about-stat-key">BA, Info Systems</span>
                    <span className="about-stat-val">Weber State</span>
                  </div>
                  <div className="about-stat-row">
                    <span className="about-stat-key">Mandarin Chinese</span>
                    <span className="about-stat-val">1993–1997</span>
                  </div>
                  <div className="about-card-divider" />
                  <div className="about-stat-row">
                    <span className="about-stat-key">Patents</span>
                    <span className="about-stat-val">2</span>
                  </div>
                  <div className="about-stat-row">
                    <span className="about-stat-key">Ironman</span>
                    <span className="about-stat-val">FL &apos;16, &apos;18, &apos;19</span>
                  </div>
                  <div className="about-card-divider" />
                  <div className="about-stat-row">
                    <span className="about-stat-key">Outside</span>
                    <span className="about-stat-val">Snowboarder · Road cyclist</span>
                  </div>
                  <div className="about-stat-row">
                    <span className="about-stat-key" />
                    <span className="about-stat-val">Side by side trails · Camping</span>
                  </div>
                </div>
              </div>

              <div className="about-card" style={{ marginTop: 12 }}>
                <div className="about-card-header">Tech Fluency</div>
                <div className="about-card-body" style={{ gap: 8 }}>
                  {[
                    'AWS (Bedrock, Lambda, DynamoDB, Amplify)',
                    'Python · TypeScript · SQL',
                    'Next.js · React',
                    'Apache Spark · Databricks',
                    'Machine Learning · LLM Orchestration',
                    'Multi-tenant SaaS Architecture',
                    'CloudFormation · IAM · Security',
                  ].map(tech => (
                    <div key={tech} className="expertise-item" style={{ fontSize: 12, color: 'var(--text2)' }}>
                      {tech}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Case Studies ────────────────────────────────────── */}
      <section className="section" id="work">
        <div className="container">
          <p className="section-label">02 — Selected Work</p>
          <h2 className="section-title" style={{ marginBottom: 48 }}>
            Platforms built,
            <span style={{ color: 'var(--accent)' }}> problems solved.</span>
          </h2>

          <div className="work-grid">
            {/* jeffe.ai */}
            <div className="case-card" style={{ marginBottom: 16 }}>
              <div className="case-card-accent" style={{ background: 'var(--accent)' }} />
              <div className="case-card-inner">
                <div>
                  <div className="case-number">01 / 03</div>
                  <div className="case-title">jeffe.ai</div>
                  <div className="case-subtitle">AI Workforce Platform · 2023–Present</div>
                  <p className="case-body">
                    Multi-tenant SaaS platform that provisions autonomous AI agents with real
                    AWS tool access. Organizations deploy supervisor and specialist agents
                    that can run scripts, query databases, manage infrastructure, and
                    orchestrate multi-step workflows — all within a tenant-isolated security
                    boundary. Built solo as founder and principal engineer.
                  </p>
                  <div className="case-tags">
                    {['Next.js 15', 'AWS Amplify', 'Amazon Bedrock', 'DynamoDB', 'Lambda', 'CloudFormation', 'TypeScript'].map(t => (
                      <span key={t} className="case-tag">{t}</span>
                    ))}
                  </div>
                </div>
                <div className="case-metrics">
                  <div className="case-metric">
                    <div className="case-metric-val" style={{ color: 'var(--accent)' }}>Multi</div>
                    <div className="case-metric-label">Tenant SaaS</div>
                  </div>
                  <div className="case-metric">
                    <div className="case-metric-val" style={{ color: 'var(--accent)' }}>AWS</div>
                    <div className="case-metric-label">Native architecture</div>
                  </div>
                  <div className="case-metric">
                    <div className="case-metric-val" style={{ color: 'var(--accent)' }}>Solo</div>
                    <div className="case-metric-label">Founder + engineer</div>
                  </div>
                </div>
              </div>
            </div>

            {/* WeLink */}
            <div className="case-card" style={{ marginBottom: 16 }}>
              <div className="case-card-accent" style={{ background: 'var(--cyan)' }} />
              <div className="case-card-inner">
                <div>
                  <div className="case-number">02 / 03</div>
                  <div className="case-title">WeLink — Enterprise Data Platform</div>
                  <div className="case-subtitle" style={{ color: 'var(--cyan)' }}>Sr. Director of Data Engineering · 2022–Present</div>
                  <p className="case-body">
                    Architected and led the build of WeLink&apos;s enterprise data platform — a
                    unified, AI-augmented data foundation that powers the company&apos;s strategy
                    of replacing four major SaaS vendors with internally built platforms:
                    <strong style={{ color: 'var(--text1)' }}> Salesforce, HubSpot, Twilio, and NICE xOne.</strong>
                  </p>
                  <p className="case-body">
                    The platform ingests and unifies customer data across every touchpoint,
                    driving AI-powered segmentation, predictive modeling, and automated
                    workflows that would otherwise require expensive third-party tooling.
                    By owning the data layer — built on Apache Spark, Databricks, and AWS —
                    WeLink gained the architectural leverage to build CRM, campaign automation,
                    communications orchestration, and contact center intelligence in-house,
                    tailored precisely to the business rather than constrained by vendor
                    roadmaps or seat-based pricing.
                  </p>
                  <p className="case-body">
                    Salesforce replacement delivered <strong style={{ color: 'var(--text1)' }}>$300K/yr in savings</strong>.
                    HubSpot Campaign Manager — built with a team of two — saves an additional
                    <strong style={{ color: 'var(--text1)' }}> $144K/yr</strong> and hit 100% internal adoption within 90 days.
                    AWS FinOps governance cut cloud infrastructure spend by <strong style={{ color: 'var(--text1)' }}>35%</strong>.
                    Beyond cost: IT teams are now augmented by autonomous AI agents, enabling the
                    company to move faster without scaling headcount.
                  </p>
                  <div className="case-tags">
                    {['Apache Spark', 'Databricks', 'Python', 'AWS', 'AI/ML', 'CDP Architecture', 'CRM', 'Campaign Automation', 'Agentic AI', 'Contact Center', 'FinOps'].map(t => (
                      <span key={t} className="case-tag">{t}</span>
                    ))}
                  </div>
                </div>
                <div className="case-metrics">
                  <div className="case-metric">
                    <div className="case-metric-val" style={{ color: 'var(--cyan)' }}>$444K+</div>
                    <div className="case-metric-label">Annual savings (vendors replaced)</div>
                  </div>
                  <div className="case-metric">
                    <div className="case-metric-val" style={{ color: 'var(--cyan)' }}>35%</div>
                    <div className="case-metric-label">AWS infrastructure cost reduction</div>
                  </div>
                  <div className="case-metric">
                    <div className="case-metric-val" style={{ color: 'var(--cyan)' }}>4</div>
                    <div className="case-metric-label">Enterprise vendors replaced</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Air2Data */}
            <div className="case-card">
              <div className="case-card-accent" style={{ background: '#a78bfa' }} />
              <div className="case-card-inner">
                <div>
                  <div className="case-number">03 / 03</div>
                  <div className="case-title">Air2Data</div>
                  <div className="case-subtitle" style={{ color: '#a78bfa' }}>Co-founder · Wi-Fi Hospitality Platform</div>
                  <p className="case-body">
                    Co-founded and built a Wi-Fi hospitality platform from 0 to 250+ hotel
                    deployments. Architected the core product, managed customer acquisition,
                    and led the engineering team through scale. Filed a patent for mobile
                    wireless network access technology that underpinned the platform&apos;s
                    unique capabilities.
                  </p>
                  <div className="case-tags">
                    {['Co-founder', 'Platform Architecture', '0→1 Build', 'Patent Filed', 'Hospitality Tech'].map(t => (
                      <span key={t} className="case-tag">{t}</span>
                    ))}
                  </div>
                </div>
                <div className="case-metrics">
                  <div className="case-metric">
                    <div className="case-metric-val" style={{ color: '#a78bfa' }}>250+</div>
                    <div className="case-metric-label">Hotel deployments</div>
                  </div>
                  <div className="case-metric">
                    <div className="case-metric-val" style={{ color: '#a78bfa' }}>1</div>
                    <div className="case-metric-label">Patent filed</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Career ──────────────────────────────────────────── */}
      <section className="section" id="career">
        <div className="container">
          <p className="section-label">03 — Career</p>
          <h2 className="section-title" style={{ marginBottom: 56 }}>
            25 years of
            <span style={{ color: 'var(--accent)' }}> building.</span>
          </h2>

          <div className="timeline">
            <div className="timeline-item">
              <div className="timeline-year">2023–Now</div>
              <div className="timeline-dot active" />
              <div className="timeline-content">
                <div className="timeline-title">Founder & Principal Engineer</div>
                <div className="timeline-company">jeffe.ai</div>
                <div className="timeline-desc">
                  Building a multi-tenant AI workforce platform on AWS. Sole engineer and founder.
                  Responsible for architecture, backend, frontend, infrastructure, and go-to-market.
                </div>
              </div>
            </div>

            <div className="timeline-item">
              <div className="timeline-year">2022–Now</div>
              <div className="timeline-dot active" />
              <div className="timeline-content">
                <div className="timeline-title">Sr. Director, Data Engineering, DS/ML & AI</div>
                <div className="timeline-company">WeLink · Lehi, UT</div>
                <div className="timeline-desc">
                  Architecting WeLink&apos;s enterprise data platform strategy — designing the unified,
                  AI-augmented data layer that powers internal replacements for Salesforce, HubSpot,
                  Twilio, and NICE xOne. Built on Apache Spark, Databricks, and AWS, the platform
                  enables AI-driven customer segmentation, predictive modeling, campaign automation,
                  communications orchestration, and contact center intelligence — all owned and operated
                  in-house. Replaced Salesforce ($300K/yr savings), HubSpot ($144K/yr), Twilio, and
                  NICE xOne. Cut AWS infrastructure spend by 35%. Augmented IT teams with autonomous
                  AI agents — enabling the company to move faster without scaling headcount.
                </div>
              </div>
            </div>

            <div style={{ marginTop: 40, marginBottom: 8, paddingLeft: 'calc(72px + 24px)' }}>
              <span style={{ fontSize: 11, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--text3)', fontFamily: 'var(--font-mono)' }}>
                Earlier Career
              </span>
            </div>

            <div className="timeline-item" style={{ opacity: 0.55 }}>
              <div className="timeline-year">Prior</div>
              <div className="timeline-dot" />
              <div className="timeline-content">
                <div className="timeline-title">VP / Director, Data Science & ML</div>
                <div className="timeline-company">Snap One · Consumer Electronics</div>
                <div className="timeline-desc">
                  Built Data Science and ML programs from 0→1 for a smart home technology company — predictive modeling, ML platform, experimentation, and team scaling.
                </div>
              </div>
            </div>

            <div className="timeline-item" style={{ opacity: 0.55 }}>
              <div className="timeline-year">Prior</div>
              <div className="timeline-dot" />
              <div className="timeline-content">
                <div className="timeline-title">Data Science Program Leadership</div>
                <div className="timeline-company">Symantec / Convirza</div>
                <div className="timeline-desc">
                  Built and scaled data science programs across enterprise security analytics and marketing analytics verticals.
                </div>
              </div>
            </div>

            <div className="timeline-item" style={{ opacity: 0.55 }}>
              <div className="timeline-year">~11 yrs</div>
              <div className="timeline-dot" />
              <div className="timeline-content">
                <div className="timeline-title">Engineering Director, R&D (China) + Senior IC Roles</div>
                <div className="timeline-company">LANDesk Software</div>
                <div className="timeline-desc">
                  11-year tenure culminating in leading 100+ engineers in Beijing R&D center. Filed OS driver deployment patent. IC to executive arc.
                </div>
              </div>
            </div>

            <div className="timeline-item" style={{ opacity: 0.55 }}>
              <div className="timeline-year">Founded</div>
              <div className="timeline-dot" />
              <div className="timeline-content">
                <div className="timeline-title">Co-Founder</div>
                <div className="timeline-company">Air2Data</div>
                <div className="timeline-desc">
                  Wi-Fi hospitality platform — 250+ hotel deployments, mobile wireless network access patent filed.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Expertise ───────────────────────────────────────── */}
      <section className="section">
        <div className="container">
          <p className="section-label">04 — Expertise</p>
          <h2 className="section-title" style={{ marginBottom: 48 }}>
            Where I create
            <span style={{ color: 'var(--accent)' }}> the most value.</span>
          </h2>

          <div className="expertise-grid">
            <div className="expertise-card">
              <span className="expertise-icon">01</span>
              <div className="expertise-title">AI & ML Platform Architecture</div>
              <div className="expertise-items">
                {[
                  'LLM orchestration (Bedrock, Claude)',
                  'Autonomous agent design',
                  'Multi-agent workflows',
                  'RAG & memory architecture',
                  'AI product from 0→1',
                ].map(item => (
                  <div key={item} className="expertise-item">{item}</div>
                ))}
              </div>
            </div>

            <div className="expertise-card">
              <span className="expertise-icon">02</span>
              <div className="expertise-title">Data Engineering & Infrastructure</div>
              <div className="expertise-items">
                {[
                  'AWS data architecture',
                  'Apache Spark / Databricks',
                  'Data pipeline design',
                  'Cost optimization (-35% at WeLink)',
                  'Real-time + batch processing',
                ].map(item => (
                  <div key={item} className="expertise-item">{item}</div>
                ))}
              </div>
            </div>

            <div className="expertise-card">
              <span className="expertise-icon">03</span>
              <div className="expertise-title">Engineering Leadership</div>
              <div className="expertise-items">
                {[
                  '100+ engineers led (Beijing R&D)',
                  'Team building from 0→scale',
                  'VP / C-suite experience',
                  'Cross-cultural leadership',
                  'Hiring & org design',
                ].map(item => (
                  <div key={item} className="expertise-item">{item}</div>
                ))}
              </div>
            </div>

            <div className="expertise-card">
              <span className="expertise-icon">04</span>
              <div className="expertise-title">AWS Cloud Architecture</div>
              <div className="expertise-items">
                {[
                  'Multi-tenant SaaS on AWS',
                  'IAM & security design',
                  'CloudFormation / Amplify',
                  'Lambda, DynamoDB, Bedrock',
                  'Cost governance & FinOps',
                ].map(item => (
                  <div key={item} className="expertise-item">{item}</div>
                ))}
              </div>
            </div>

            <div className="expertise-card">
              <span className="expertise-icon">05</span>
              <div className="expertise-title">Product & Platform Strategy</div>
              <div className="expertise-items">
                {[
                  'SaaS product development',
                  'Build vs. buy decisions',
                  'GTM & pricing strategy',
                  'AWS Marketplace experience',
                  'Founding-to-scale arc',
                ].map(item => (
                  <div key={item} className="expertise-item">{item}</div>
                ))}
              </div>
            </div>

            <div className="expertise-card">
              <span className="expertise-icon">06</span>
              <div className="expertise-title">Data Science & Analytics</div>
              <div className="expertise-items">
                {[
                  'ML program leadership',
                  'Python · SQL · Spark',
                  'Predictive modeling',
                  'Marketing analytics',
                  'Enterprise security analytics',
                ].map(item => (
                  <div key={item} className="expertise-item">{item}</div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Contact ─────────────────────────────────────────── */}
      <section className="contact-section" id="contact">
        <div className="contact-glow" />
        <div className="container" style={{ position: 'relative' }}>
          <p className="section-label" style={{ justifyContent: 'center' }}>05 — Contact</p>
          <h2 className="contact-title">
            Let&apos;s<span> talk.</span>
          </h2>
          <p className="contact-sub">
            Exploring VP of Data & Analytics, CDO, and VP/CTO opportunities.
            Particularly interested in organizations building the data foundation
            for AI-driven transformation at scale.
          </p>
          <div className="contact-links">
            <a className="contact-link primary" href="mailto:jeffhallj@gmail.com">
              jeffhallj@gmail.com
            </a>
            <a
              className="contact-link"
              href="https://www.linkedin.com/in/jeff-hall-io"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn ↗
            </a>
            <a
              className="contact-link"
              href="https://jeffe.ai"
              target="_blank"
              rel="noopener noreferrer"
            >
              jeffe.ai ↗
            </a>
          </div>
        </div>
      </section>

      {/* ── Footer ──────────────────────────────────────────── */}
      <footer className="footer">
        <div className="container">
          <div className="footer-inner">
            <div className="footer-name">Jeff Hall</div>
            <div className="footer-copy">
              Salt Lake City, UT · jeffhallj@gmail.com
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
