import { useEffect, useState } from 'react'

function App() {
  const [theme, setTheme] = useState('light')
  const [mobileNavOpen, setMobileNavOpen] = useState(false)
  const [openFaqIndex, setOpenFaqIndex] = useState(0)

  // Initial theme: localStorage -> prefers-color-scheme -> light
  useEffect(() => {
    try {
      const stored = window.localStorage.getItem('thelbe-theme')
      if (stored === 'light' || stored === 'dark') {
        setTheme(stored)
        document.documentElement.setAttribute('data-theme', stored)
        return
      }
    } catch {
      // ignore
    }

    const prefersDark =
      window.matchMedia &&
      window.matchMedia('(prefers-color-scheme: dark)').matches
    const initialTheme = prefersDark ? 'dark' : 'light'
    setTheme(initialTheme)
    document.documentElement.setAttribute('data-theme', initialTheme)
  }, [])

  // Sync theme to <html> and localStorage
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    try {
      window.localStorage.setItem('thelbe-theme', theme)
    } catch {
      // ignore
    }
  }, [theme])

  // Lock scroll when mobile nav is open
  useEffect(() => {
    const originalOverflow = document.body.style.overflow
    if (mobileNavOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = originalOverflow
    }
    return () => {
      document.body.style.overflow = originalOverflow
    }
  }, [mobileNavOpen])

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))
  }

  const scrollToId = (id) => {
    const el = document.getElementById(id)
    if (!el) return
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const handleNavClick = (event, id) => {
    event.preventDefault()
    setMobileNavOpen(false)
    scrollToId(id)
  }

  const faqItems = [
    {
      question: 'Do I need to change my POS or software?',
      answer:
        'Usually not. We start by mapping what you already use and design the operating system around that. If we see a change that would clearly save time or money, we explain why and let you decide.',
    },
    {
      question: 'How much of my time will this take?',
      answer:
        'Most projects need a 60–90 minute discovery session and one or two shorter check-ins. We handle the OS design, dashboards and automations in the background while you keep serving customers.',
    },
    {
      question: 'What if my data is messy or incomplete?',
      answer:
        'That is normal. Every project includes a basic clean-up and structure step so your numbers, segments and automations start from a solid base instead of a pile of exports.',
    },
    {
      question: 'Can you work with my accountant or bookkeeper?',
      answer:
        'Yes. We are happy to align dashboards and reports with the way your accountant already thinks about your numbers, so nothing feels unfamiliar or disconnected.',
    },
    {
      question: 'Is there any long-term contract?',
      answer:
        'The operating system build is a one-time scoped project. Optional ongoing support is month-to-month; you can pause or stop it whenever you like.',
    },
  ]

  const currentYear = new Date().getFullYear()

  return (
    <div className="app-root">
      <header className="site-header">
        <div className="page-container nav-inner">
          <div className="nav-left">
            <a
              href="#hero"
              onClick={(event) => handleNavClick(event, 'hero')}
              style={{ textDecoration: 'none' }}
            >
              <div className="nav-logo-mark">LBE</div>
            </a>
            <a
              href="#hero"
              onClick={(event) => handleNavClick(event, 'hero')}
              style={{ textDecoration: 'none' }}
            >
              <div className="nav-brand-text">
                <span className="nav-brand-main">The LBE</span>
                <span className="nav-brand-sub">
                  Local Business Enablement
                </span>
              </div>
            </a>
          </div>

          <div className="nav-middle">
            <nav className="nav-links">
              <a
                href="#benefits"
                className="nav-link"
                onClick={(event) => handleNavClick(event, 'benefits')}
              >
                Benefits
              </a>
              <a
                href="#live-view"
                className="nav-link"
                onClick={(event) => handleNavClick(event, 'live-view')}
              >
                Live view
              </a>
              <a
                href="#owners"
                className="nav-link"
                onClick={(event) => handleNavClick(event, 'owners')}
              >
                For owners
              </a>
              <a
                href="#faq"
                className="nav-link"
                onClick={(event) => handleNavClick(event, 'faq')}
              >
                FAQ
              </a>
              <a
                href="#contact"
                className="nav-link"
                onClick={(event) => handleNavClick(event, 'contact')}
              >
                Contact
              </a>
            </nav>
          </div>

          <div className="nav-right">
            <button
              type="button"
              className="nav-toggle-theme"
              aria-label="Toggle color theme"
              onClick={toggleTheme}
            >
              <span className="nav-toggle-theme-icon">
                {theme === 'dark' ? '☀️' : '🌙'}
              </span>
            </button>
            <span className="nav-phone">Call: (403) 555-0123</span>
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={(event) => handleNavClick(event, 'contact')}
            >
              Book a System Session
            </button>
            <button
              type="button"
              className="nav-hamburger"
              aria-label="Open navigation"
              onClick={() => setMobileNavOpen(true)}
            >
              <div className="nav-hamburger-lines" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
            </button>
          </div>
        </div>
      </header>

      {mobileNavOpen && (
        <div className="mobile-menu" role="dialog" aria-modal="true">
          <div className="mobile-menu-inner">
            <div className="mobile-menu-panel">
              <div className="mobile-menu-header">
                <div className="mobile-menu-title">The LBE</div>
                <button
                  type="button"
                  className="mobile-menu-close"
                  aria-label="Close navigation"
                  onClick={() => setMobileNavOpen(false)}
                >
                  ✕
                </button>
              </div>
              <div className="mobile-menu-links">
                <button
                  type="button"
                  className="btn btn-ghost"
                  onClick={toggleTheme}
                >
                  {theme === 'dark' ? 'Use light mode' : 'Use dark mode'}
                </button>
                <a
                  href="#hero"
                  className="mobile-menu-link"
                  onClick={(event) => handleNavClick(event, 'hero')}
                >
                  Overview
                </a>
                <a
                  href="#benefits"
                  className="mobile-menu-link"
                  onClick={(event) => handleNavClick(event, 'benefits')}
                >
                  Benefits
                </a>
                <a
                  href="#live-view"
                  className="mobile-menu-link"
                  onClick={(event) => handleNavClick(event, 'live-view')}
                >
                  Live view
                </a>
                <a
                  href="#owners"
                  className="mobile-menu-link"
                  onClick={(event) => handleNavClick(event, 'owners')}
                >
                  For owners
                </a>
                <a
                  href="#faq"
                  className="mobile-menu-link"
                  onClick={(event) => handleNavClick(event, 'faq')}
                >
                  FAQ
                </a>
              </div>
              <div className="mobile-menu-footer">
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={(event) => handleNavClick(event, 'contact')}
                >
                  Book a System Session
                </button>
                <div className="mobile-menu-phone">
                  Prefer to call? <strong>(403) 555-0123</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <main>
        {/* HERO */}
        <section id="hero" className="section hero-section">
          <div className="page-container">
            <div className="hero-grid">
              <div>
                <div className="hero-overline">
                  <span className="hero-overline-pill" />
                  <span>LOCAL BUSINESS OPERATING SYSTEM</span>
                </div>
                <h1 className="hero-heading">
                  Turn your local business into a calm, repeatable machine.
                </h1>
                <p className="hero-subtitle">
                  The LBE builds the operating system behind your shop — so you
                  can see profit clearly, keep customers coming back and know
                  what tomorrow is likely to look like.
                </p>

                <div className="hero-benefit-row">
                  <div className="hero-benefit-pill">
                    <span className="hero-benefit-dot" />
                    <span>One daily view of sales, visits and profit</span>
                  </div>
                  <div className="hero-benefit-pill">
                    <span className="hero-benefit-dot" />
                    <span>Automatic nudges that bring customers back</span>
                  </div>
                  <div className="hero-benefit-pill">
                    <span className="hero-benefit-dot" />
                    <span>Routines your team can actually follow</span>
                  </div>
                </div>

                <div className="hero-cta-row">
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={(event) => handleNavClick(event, 'contact')}
                  >
                    Book a System Session
                  </button>
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={(event) => handleNavClick(event, 'live-view')}
                  >
                    View control room example
                  </button>
                </div>

                <p className="hero-footnote">
                  Built for owner-operated cafés, salons, clinics and shops in
                  Calgary. We work in-person or remote, using the tools you
                  already have.
                </p>
              </div>

              <div className="hero-right">
                <div className="hero-visual">
                  <div className="hero-panel-stack">
                    <div className="hero-panel">
                      <div className="hero-panel-header">
                        <div className="hero-panel-title">
                          Today&apos;s control room
                        </div>
                        <div className="hero-panel-pill">
                          <span className="hero-panel-pill-dot" />
                          <span>Stable day</span>
                        </div>
                      </div>

                      <div className="hero-panel-body">
                        <div>
                          <div className="hero-mini-card">
                            <div className="hero-mini-label">TODAY</div>
                            <div className="hero-mini-value">
                              CA$ 4,680
                            </div>
                            <div className="hero-mini-sub">
                              ▲ 21% vs last Tuesday
                            </div>
                            <div className="hero-mini-progress">
                              <div className="hero-mini-progress-fill" />
                            </div>
                          </div>

                          <div className="hero-mini-card">
                            <div className="hero-mini-label">
                              RETURNING CUSTOMERS
                            </div>
                            <div className="hero-mini-value">44%</div>
                            <div className="hero-mini-sub">
                              ▲ 9 points after win-back flow
                            </div>
                          </div>
                        </div>

                        <div className="hero-chart-card">
                          <div className="hero-chart-header">
                            <div className="hero-chart-title">
                              LAST 7 DAYS
                            </div>
                            <div className="hero-chart-filter">
                              Sales · Visits
                            </div>
                          </div>
                          <div className="hero-chart-bars">
                            <div className="hero-chart-bar" />
                            <div className="hero-chart-bar" />
                            <div className="hero-chart-bar" />
                            <div className="hero-chart-bar" />
                            <div className="hero-chart-bar" />
                            <div className="hero-chart-bar" />
                            <div className="hero-chart-bar" />
                          </div>
                          <div className="hero-chart-footer">
                            <span>Mon · Tue · Wed · Thu · Fri · Sat · Sun</span>
                            <div className="hero-chart-dots">
                              <div className="hero-chart-dot" />
                              <div className="hero-chart-dot" />
                              <div className="hero-chart-dot" />
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="hero-panel-footer">
                        <span>
                          Next up: 8 review requests and 3 win-back emails go
                          out at 7:30 pm.
                        </span>
                        <a href="#live-view" className="hero-panel-footer-link">
                          View operating checklist
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* BENEFITS */}
        <section id="benefits" className="section">
          <div className="page-container section-narrow">
            <div className="eyebrow">BENEFITS</div>
            <h2>What changes in your first 30 days.</h2>
            <p style={{ marginTop: 10 }}>
              The LBE is not a “nice to have” dashboard. It is an operating
              system that changes how your business feels day to day. Here is
              what owners usually notice first.
            </p>

            <div className="benefits-grid">
              {/* Benefit 1 */}
              <article className="benefit-card">
                <div className="benefit-chart-shell">
                  <div className="benefit-chart-label">
                    Profit visibility snapshot
                  </div>
                  <div className="benefit-chart-bars">
                    <div className="benefit-chart-bar" />
                    <div className="benefit-chart-bar" />
                    <div className="benefit-chart-bar" />
                  </div>
                  <div className="benefit-chart-tag">Know where profit is</div>
                </div>
                <div>
                  <div className="benefit-content-title">
                    You finally see where your profit actually comes from.
                  </div>
                  <p className="benefit-content-text">
                    Instead of guessing, you get a single view of products,
                    services and segments that truly drive profit — not only
                    revenue.
                  </p>
                  <ul className="benefit-list">
                    <li className="benefit-list-item">
                      <span className="benefit-list-icon" />
                      <span>
                        Clear breakdown of profit by category, day and channel.
                      </span>
                    </li>
                    <li className="benefit-list-item">
                      <span className="benefit-list-icon" />
                      <span>
                        Weekly email summary so you do not have to open a
                        spreadsheet.
                      </span>
                    </li>
                    <li className="benefit-list-item">
                      <span className="benefit-list-icon" />
                      <span>
                        Simple “stop, keep, double down” list for product and
                        offer decisions.
                      </span>
                    </li>
                  </ul>
                </div>
              </article>

              {/* Benefit 2 */}
              <article className="benefit-card">
                <div className="benefit-chart-shell">
                  <div className="benefit-chart-label">
                    Repeat visit pattern
                  </div>
                  <div className="benefit-chart-bars">
                    <div className="benefit-chart-bar" />
                    <div className="benefit-chart-bar" />
                    <div className="benefit-chart-bar" />
                  </div>
                  <div className="benefit-chart-tag">More people back</div>
                </div>
                <div>
                  <div className="benefit-content-title">
                    Customers come back more often without extra discounts.
                  </div>
                  <p className="benefit-content-text">
                    We build quick journeys around first visits, regulars and
                    at-risk customers — using your existing tools — so more
                    people return without you chasing them.
                  </p>
                  <ul className="benefit-list">
                    <li className="benefit-list-item">
                      <span className="benefit-list-icon" />
                      <span>Smart review and thank-you flows after visits.</span>
                    </li>
                    <li className="benefit-list-item">
                      <span className="benefit-list-icon" />
                      <span>
                        Gentle win-back nudges when good customers go quiet.
                      </span>
                    </li>
                    <li className="benefit-list-item">
                      <span className="benefit-list-icon" />
                      <span>
                        Optional birthday or milestone messages that feel human,
                        not spammy.
                      </span>
                    </li>
                  </ul>
                </div>
              </article>

              {/* Benefit 3 */}
              <article className="benefit-card">
                <div className="benefit-chart-shell">
                  <div className="benefit-chart-label">
                    Day rhythm overview
                  </div>
                  <div className="benefit-chart-bars">
                    <div className="benefit-chart-bar" />
                    <div className="benefit-chart-bar" />
                    <div className="benefit-chart-bar" />
                  </div>
                  <div className="benefit-chart-tag">Calmer days</div>
                </div>
                <div>
                  <div className="benefit-content-title">
                    Days feel calmer because everyone knows the rhythm.
                  </div>
                  <p className="benefit-content-text">
                    Routines for opening, closing and key checks are made
                    visible in one operating view, so staff ask fewer
                    “what&apos;s next?” questions.
                  </p>
                  <ul className="benefit-list">
                    <li className="benefit-list-item">
                      <span className="benefit-list-icon" />
                      <span>
                        Daily and weekly checklists tied directly to your
                        numbers.
                      </span>
                    </li>
                    <li className="benefit-list-item">
                      <span className="benefit-list-icon" />
                      <span>
                        Clear responsibilities so tasks do not live only in your
                        head.
                      </span>
                    </li>
                    <li className="benefit-list-item">
                      <span className="benefit-list-icon" />
                      <span>
                        A simple “today at a glance” panel for shift leads.
                      </span>
                    </li>
                  </ul>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* LIVE VIEW / OS CARD */}
        <section id="live-view" className="section">
          <div className="page-container">
            <div className="section-narrow">
              <div className="eyebrow">LIVE CONTROL ROOM</div>
              <h2>What your operating system feels like day to day.</h2>
              <p style={{ marginTop: 10 }}>
                Instead of three different reports and a stack of sticky notes,
                you get one calm control room that shows you today, this week
                and what is scheduled to happen next.
              </p>
            </div>

            <div className="live-section-inner" style={{ marginTop: 26 }}>
              <div className="live-os-card" aria-label="Operating system example">
                <aside className="live-os-sidebar">
                  <div className="live-os-sidebar-title">Today&apos;s focus</div>
                  <div className="live-os-sidebar-item">
                    <span>Morning prep</span>
                    <span className="live-os-sidebar-dot" />
                  </div>
                  <div className="live-os-sidebar-item">
                    <span>Review requests</span>
                    <span className="live-os-sidebar-dot" />
                  </div>
                  <div className="live-os-sidebar-item">
                    <span>At-risk customers</span>
                    <span className="live-os-sidebar-dot" />
                  </div>
                </aside>

                <div className="live-os-main">
                  <div className="live-os-main-header">
                    <div className="live-os-main-title">
                      Control room · Tuesday
                    </div>
                    <div className="live-os-main-tabs">
                      <span className="live-os-tab live-os-tab--active">
                        Overview
                      </span>
                      <span className="live-os-tab">Customers</span>
                      <span className="live-os-tab">Routines</span>
                    </div>
                  </div>

                  <div className="live-os-chart">
                    <div className="live-os-chart-col">
                      <div
                        className="live-os-chart-bar live-os-chart-bar--quiet"
                        style={{ height: '42%' }}
                      />
                      <div className="live-os-chart-label">Mon</div>
                    </div>
                    <div className="live-os-chart-col">
                      <div
                        className="live-os-chart-bar"
                        style={{ height: '72%' }}
                      />
                      <div className="live-os-chart-label">Tue</div>
                    </div>
                    <div className="live-os-chart-col">
                      <div
                        className="live-os-chart-bar"
                        style={{ height: '91%' }}
                      />
                      <div className="live-os-chart-label">Wed</div>
                    </div>
                    <div className="live-os-chart-col">
                      <div
                        className="live-os-chart-bar"
                        style={{ height: '63%' }}
                      />
                      <div className="live-os-chart-label">Thu</div>
                    </div>
                    <div className="live-os-chart-col">
                      <div
                        className="live-os-chart-bar"
                        style={{ height: '84%' }}
                      />
                      <div className="live-os-chart-label">Fri</div>
                    </div>
                  </div>

                  <div className="live-os-line">
                    <div className="live-os-line-curve" />
                  </div>

                  <div className="live-os-foot">
                    <span>
                      &quot;Good&quot; day defined: profit, repeat visits and
                      key tasks all green.
                    </span>
                    <span>Next rhythm check: Friday 3:00 pm</span>
                  </div>
                </div>
              </div>

              <div className="live-benefits">
                <div className="live-benefit-item">
                  <div className="live-benefit-icon">1</div>
                  <div>
                    <div className="live-benefit-text-title">
                      One place where your numbers and routines meet.
                    </div>
                    <div className="live-benefit-text-body">
                      Sales, visits, reviews and tasks are not split across
                      tools. You get one operating view that combines them, so
                      “how are we doing?” has a simple answer.
                    </div>
                  </div>
                </div>

                <div className="live-benefit-item">
                  <div className="live-benefit-icon">2</div>
                  <div>
                    <div className="live-benefit-text-title">
                      Decisions become weekly, not daily emergencies.
                    </div>
                    <div className="live-benefit-text-body">
                      Instead of reacting to surprises, you adopt a rhythm:
                      weekly review of key indicators and actions, built into
                      the system, not into your memory.
                    </div>
                  </div>
                </div>

                <div className="live-benefit-item">
                  <div className="live-benefit-icon">3</div>
                  <div>
                    <div className="live-benefit-text-title">
                      Your staff understand what a “good day” looks like.
                    </div>
                    <div className="live-benefit-text-body">
                      We connect the dashboard to simple checklists and
                      definitions of success, so your team sees exactly what
                      matters and when they are on track.
                    </div>
                  </div>
                </div>

                <div>
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={(event) => handleNavClick(event, 'contact')}
                  >
                    Ask us to map your control room
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* OWNERS / WHO IT'S FOR */}
        <section id="owners" className="section">
          <div className="page-container section-narrow">
            <div className="eyebrow">FOR OWNER-OPERATORS</div>
            <h2>What owners tell us after the system is live.</h2>
            <p style={{ marginTop: 10 }}>
              The tools and data stay mostly the same. The feeling changes:
              fewer surprises, more predictable weeks and a clearer sense of
              control.
            </p>

            <div className="owners-grid">
              <article className="owner-card">
                <div className="owner-card-header">
                  <div className="owner-card-badge">A</div>
                  <div className="owner-card-title">Clarity about profit.</div>
                </div>
                <div className="owner-card-body">
                  &quot;I do not have to dig through three reports to know if
                  this week is working. I check one view, and it tells me where
                  the money is actually coming from.&quot;
                </div>
              </article>

              <article className="owner-card">
                <div className="owner-card-header">
                  <div className="owner-card-badge">B</div>
                  <div className="owner-card-title">
                    Repeat business feels intentional.
                  </div>
                </div>
                <div className="owner-card-body">
                  &quot;Instead of hoping people come back, I know there are
                  journeys and review flows running quietly in the background.
                  The numbers show it.&quot;
                </div>
              </article>

              <article className="owner-card">
                <div className="owner-card-header">
                  <div className="owner-card-badge">C</div>
                  <div className="owner-card-title">
                    Days are calmer for the team.
                  </div>
                </div>
                <div className="owner-card-body">
                  &quot;We still work hard, but the panic is gone. Everyone
                  understands today&apos;s plan, and I am not the only person
                  who sees the full picture.&quot;
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="section">
          <div className="page-container section-narrow">
            <div className="eyebrow">FAQ</div>
            <h2>Questions owners usually ask us.</h2>
            <p style={{ marginTop: 10, marginBottom: 18 }}>
              If you do not see your question here, mention it when you book
              your System Session. We are happy to talk through edge cases.
            </p>

            <div className="faq-list">
              {faqItems.map((item, index) => {
                const open = openFaqIndex === index
                return (
                  <div className="faq-item" key={item.question}>
                    <button
                      type="button"
                      className="faq-header"
                      onClick={() =>
                        setOpenFaqIndex((current) =>
                          current === index ? -1 : index,
                        )
                      }
                    >
                      <span className="faq-question">{item.question}</span>
                      <span
                        className={
                          'faq-chevron' +
                          (open ? ' faq-chevron-open' : '')
                        }
                      >
                        ⟶
                      </span>
                    </button>
                    {open && (
                      <div className="faq-body">
                        <p>{item.answer}</p>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* CONTACT / FINAL CTA */}
        <section id="contact" className="section contact-section">
          <div className="page-container">
            <div className="contact-shell">
              <div className="eyebrow">GET STARTED</div>
              <h2 className="contact-heading">Book your System Session.</h2>
              <p className="contact-text">
                We will review your current tools, map your operating system and
                show you what we would build — with a clear scope, timeline and
                quote. No obligation, no jargon.
              </p>

              <form
                className="contact-form"
                onSubmit={(event) => event.preventDefault()}
              >
                <div className="contact-row-double">
                  <div>
                    <label className="contact-label" htmlFor="name">
                      Your name
                    </label>
                    <input
                      id="name"
                      className="contact-input"
                      type="text"
                      placeholder="Jane Doe"
                    />
                  </div>
                  <div>
                    <label className="contact-label" htmlFor="business">
                      Business name
                    </label>
                    <input
                      id="business"
                      className="contact-input"
                      type="text"
                      placeholder="Neighbourhood Café"
                    />
                  </div>
                </div>

                <div className="contact-row-double">
                  <div>
                    <label className="contact-label" htmlFor="email">
                      Email
                    </label>
                    <input
                      id="email"
                      className="contact-input"
                      type="email"
                      placeholder="you@example.com"
                    />
                  </div>
                  <div>
                    <label className="contact-label" htmlFor="phone">
                      Phone number
                    </label>
                    <input
                      id="phone"
                      className="contact-input"
                      type="text"
                      placeholder="(403) 555-0123"
                    />
                  </div>
                </div>

                <div>
                  <label className="contact-label" htmlFor="type">
                    What kind of business do you run?
                  </label>
                  <input
                    id="type"
                    className="contact-input"
                    type="text"
                    placeholder="Café, salon, clinic, shop…"
                  />
                </div>

                <div>
                  <label className="contact-label" htmlFor="headache">
                    What is the biggest headache you would like to fix?
                  </label>
                  <textarea
                    id="headache"
                    className="contact-textarea"
                    placeholder="For example: I cannot see profit by category, or I never know if repeat visits are improving."
                  />
                </div>

                <div className="contact-button-row">
                  <button type="submit" className="btn btn-primary" disabled>
                    Book my System Session
                  </button>
                </div>
              </form>

              <div className="contact-footer">
                <div>Prefer to call? (403) 555-0123</div>
                <div>Typical response time: within 1 business day.</div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="site-footer">
        <div className="footer-inner">
          <div className="footer-top">
            <div className="footer-brand">
              <div className="footer-logo">The LBE</div>
              <div className="footer-sub">
                LBE Inc. · Local Business Enablement · Calgary, Alberta
              </div>
            </div>
            <div className="footer-links">
              <a href="#hero" className="footer-link">
                Overview
              </a>
              <a href="#benefits" className="footer-link">
                Benefits
              </a>
              <a href="#live-view" className="footer-link">
                Live view
              </a>
              <a href="#contact" className="footer-link">
                Contact
              </a>
              <a href="mailto:hello@thelbe.ca" className="footer-link">
                hello@thelbe.ca
              </a>
            </div>
          </div>
          <div className="footer-bottom">
            © {currentYear} LBE Inc. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
