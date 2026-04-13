import { useEffect, useState } from 'react'

const phoneDisplay = '081 899 4659'
const phoneRaw = '27818994659'
const email = 'info@mpmanyikeattorneys.co.za'
const address = '5 Springbok Cres, Kriel, 2271'
const mapsUrl = 'https://www.google.com/maps/dir/?api=1&destination=5+Springbok+Cres,+Kriel,+2271'

const services = [
  {
    title: 'Estate Planning',
    icon: 'shield',
    tone: 'emerald',
    summary: 'Wills and estate plans that protect your assets and reflect your wishes.',
    details:
      'We assist clients in structuring their estates so assets are protected and distributed according to their wishes. This includes drafting wills and creating tailored estate plans that provide long-term security for loved ones.',
  },
  {
    title: 'Administration of Estates',
    icon: 'document',
    tone: 'sage',
    summary: 'Guidance from estate reporting to final distribution.',
    details:
      'We provide comprehensive estate administration services, guiding executors and beneficiaries through every step of the process. From reporting the estate to the Master of the High Court to final distribution, we focus on compliance, efficiency, and reduced stress.',
  },
  {
    title: 'Unlawful Arrest',
    icon: 'scales',
    tone: 'pine',
    summary: 'Representation where rights were violated through arrest, detention, or abuse of power.',
    details:
      'We represent clients whose rights have been violated through unlawful arrest, detention, or abuse of power. Our firm is committed to protecting constitutional rights and pursuing fair compensation for damages suffered.',
  },
  {
    title: 'Debt Collection',
    icon: 'coins',
    tone: 'gold',
    summary: 'Efficient recovery strategies for individuals and businesses.',
    details:
      'We assist with recovering outstanding debts through legally compliant processes including demand letters, negotiations, and legal action where necessary to improve the chances of successful recovery.',
  },
  {
    title: 'Conveyancing & Property Law',
    icon: 'home',
    tone: 'mint',
    summary: 'Property transfers handled with precision and legal care.',
    details:
      'We handle all aspects of property transfers and conveyancing, from drafting agreements to registration at the Deeds Office. The focus is a smooth and legally compliant process for both buyers and sellers.',
  },
  {
    title: 'Contracts & Agreements',
    icon: 'document',
    tone: 'jade',
    summary: 'Drafting and review to reduce risk and protect your interests.',
    details:
      'We draft, review, and advise on a variety of contracts and agreements to ensure they are legally sound and enforceable, helping clients minimise risk in both personal and business transactions.',
  },
  {
    title: 'Antenuptial Contracts',
    icon: 'rings',
    tone: 'olive',
    summary: 'Clear financial arrangements for marriage, properly drafted and registered.',
    details:
      'We draft and register antenuptial contracts tailored to protect assets and regulate financial arrangements in marriage. We ensure both parties understand the implications and that the agreement complies with legal requirements.',
  },
  {
    title: 'Civil Litigation',
    icon: 'gavel',
    tone: 'forest',
    summary: 'Strategic representation across a broad range of civil disputes.',
    details:
      'We represent clients in a wide range of civil matters, offering strategic advice and strong legal representation from initial consultation through court proceedings, always aiming for efficient and favourable outcomes.',
  },
  {
    title: 'Divorce & Family Law',
    icon: 'family',
    tone: 'leaf',
    summary: 'Professional support in divorce, custody, maintenance, and related family matters.',
    details:
      'We provide professional and compassionate legal support in divorce proceedings and family-related matters, including child custody, maintenance, parental rights, and settlement agreements.',
  },
  {
    title: 'General Legal Advice',
    icon: 'chat',
    tone: 'teal',
    summary: 'Practical guidance when you need clarity before taking action.',
    details:
      'We provide clear, practical, and reliable legal advice across a broad range of matters so that clients understand their rights, obligations, and available options before making important decisions.',
  },
]

const heroHighlights = ['Estate administration', 'Property and contracts', 'Family and civil matters']

const contactOptions = [
  {
    label: 'Call or WhatsApp',
    value: phoneDisplay,
    href: `https://wa.me/${phoneRaw}`,
  },
  {
    label: 'Email',
    value: email,
    href: `mailto:${email}`,
  },
  {
    label: 'Address',
    value: address,
    href: mapsUrl,
  },
]

function Icon({ name, className = '' }) {
  const commonProps = {
    className,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: '1.8',
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': 'true',
  }

  switch (name) {
    case 'whatsapp':
      return (
        <svg {...commonProps}>
          <path d="M12 21a8.5 8.5 0 0 0 7.3-12.8A8.5 8.5 0 0 0 5.4 18.7L4 21l2.5-.8A8.4 8.4 0 0 0 12 21Z" />
          <path d="M9.2 8.9c.2-.4.4-.4.6-.4h.5c.2 0 .4 0 .6.5l.7 1.6c.1.2.1.4 0 .6l-.4.5c-.2.2-.2.3-.1.5.3.5.8 1.1 1.4 1.6.7.6 1.4 1 2 1.2.2.1.3 0 .5-.1l.6-.7c.2-.2.4-.2.6-.1l1.5.7c.3.2.4.3.4.5 0 .4-.2 1-.6 1.3-.5.4-1.1.5-1.7.4-.7-.1-1.5-.4-2.8-1.2-1.3-.9-2.6-2.1-3.4-3.5-.7-1.2-.9-2-.8-2.7.1-.6.3-1.1.7-1.4Z" />
        </svg>
      )
    case 'mail':
      return (
        <svg {...commonProps}>
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="m4 7 8 6 8-6" />
        </svg>
      )
    case 'shield':
      return (
        <svg {...commonProps}>
          <path d="M12 3 5 6v5c0 4.2 2.6 8 7 10 4.4-2 7-5.8 7-10V6l-7-3Z" />
        </svg>
      )
    case 'document':
      return (
        <svg {...commonProps}>
          <path d="M8 3h6l4 4v14H8a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z" />
          <path d="M14 3v5h5" />
        </svg>
      )
    case 'scales':
      return (
        <svg {...commonProps}>
          <path d="M12 4v16" />
          <path d="M5 8h14" />
          <path d="m7 8-3 5h6l-3-5Z" />
          <path d="m17 8-3 5h6l-3-5Z" />
          <path d="M9 20h6" />
        </svg>
      )
    case 'coins':
      return (
        <svg {...commonProps}>
          <ellipse cx="12" cy="6" rx="6" ry="3" />
          <path d="M6 6v6c0 1.7 2.7 3 6 3s6-1.3 6-3V6" />
          <path d="M6 12v6c0 1.7 2.7 3 6 3s6-1.3 6-3v-6" />
        </svg>
      )
    case 'home':
      return (
        <svg {...commonProps}>
          <path d="m3 11 9-7 9 7" />
          <path d="M5 10v10h14V10" />
        </svg>
      )
    case 'rings':
      return (
        <svg {...commonProps}>
          <circle cx="9" cy="13" r="4" />
          <circle cx="15" cy="13" r="4" />
        </svg>
      )
    case 'gavel':
      return (
        <svg {...commonProps}>
          <path d="m14 6 4 4" />
          <path d="m8 12 6-6 4 4-6 6" />
          <path d="M6 14 3 17" />
          <path d="m11 17 6 4" />
          <path d="M2 22h20" />
        </svg>
      )
    case 'family':
      return (
        <svg {...commonProps}>
          <circle cx="8" cy="8" r="2.5" />
          <circle cx="16" cy="8" r="2.5" />
          <path d="M4.5 19a3.5 3.5 0 0 1 7 0" />
          <path d="M12.5 19a3.5 3.5 0 0 1 7 0" />
        </svg>
      )
    case 'chat':
      return (
        <svg {...commonProps}>
          <path d="M4 5h16v10H8l-4 4V5Z" />
        </svg>
      )
    case 'map':
      return (
        <svg {...commonProps}>
          <path d="M9 18 3 20V6l6-2 6 2 6-2v14l-6 2-6-2Z" />
          <path d="M9 4v14" />
          <path d="M15 6v14" />
        </svg>
      )
    default:
      return null
  }
}

export default function App() {
  const [status, setStatus] = useState(null)
  const [isSendingEmail, setIsSendingEmail] = useState(false)
  const [selectedServiceIndex, setSelectedServiceIndex] = useState(0)
  const [mapToastVisible, setMapToastVisible] = useState(false)
  const [isHeaderVisible, setIsHeaderVisible] = useState(true)

  useEffect(() => {
    let lastScrollY = window.scrollY
    let ticking = false

    function updateHeaderVisibility() {
      const isSmallScreen = window.innerWidth <= 768
      const currentScrollY = window.scrollY

      if (isSmallScreen || currentScrollY <= 24 || currentScrollY < lastScrollY) {
        setIsHeaderVisible(true)
      } else {
        setIsHeaderVisible(false)
      }

      lastScrollY = currentScrollY
      ticking = false
    }

    function handleScroll() {
      if (ticking) {
        return
      }

      ticking = true
      window.requestAnimationFrame(updateHeaderVisibility)
    }

    function handleResize() {
      lastScrollY = window.scrollY
      setIsHeaderVisible(true)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', handleResize)

    updateHeaderVisibility()

    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  function scrollToSection(event, targetId, extraOffset = 16) {
    event.preventDefault()

    const target = document.getElementById(targetId)
    const header = document.querySelector('.site-header')

    if (!target) {
      return
    }

    const headerHeight = header instanceof HTMLElement ? header.offsetHeight : 0
    const top = target.getBoundingClientRect().top + window.scrollY - headerHeight - extraOffset

    window.history.replaceState(null, '', `#${targetId}`)
    window.scrollTo({ top: Math.max(top, 0), behavior: 'smooth' })
  }

  function getConsultationDraft(form) {
    const formData = new FormData(form)
    const name = formData.get('name')?.toString().trim() ?? ''
    const clientEmail = formData.get('email')?.toString().trim() ?? ''
    const phone = formData.get('phone')?.toString().trim() ?? ''
    const service = formData.get('service')?.toString().trim() ?? ''
    const details = formData.get('details')?.toString().trim() ?? ''

    return {
      subject: `Consultation request from ${name || 'Website visitor'}`,
      lines: [
        `Name: ${name}`,
        `Email: ${clientEmail}`,
        `Phone: ${phone}`,
        `Service required: ${service}`,
        '',
        'Matter details:',
        details,
      ],
    }
  }

  async function handleConsultationChannel(event, channel) {
    event.preventDefault()

    const form = event.currentTarget.form

    if (!(form instanceof HTMLFormElement) || !form.reportValidity()) {
      return
    }

    const draft = getConsultationDraft(form)

    if (channel === 'whatsapp') {
      const message = encodeURIComponent([draft.subject, '', ...draft.lines].join('\n'))
      window.open(`https://wa.me/${phoneRaw}?text=${message}`, '_blank', 'noopener,noreferrer')
      setStatus({
        type: 'success',
        message: 'WhatsApp has been opened with your enquiry details. You can review the message and send it directly.',
      })
      form.reset()
      return
    }

    try {
      setIsSendingEmail(true)
      setStatus({ type: 'info', message: 'Sending your enquiry email...' })

      const payload = new URLSearchParams({
        _subject: draft.subject,
        _captcha: 'false',
        _replyto: draft.lines[1].replace('Email: ', ''),
        name: draft.lines[0].replace('Name: ', ''),
        email: draft.lines[1].replace('Email: ', ''),
        phone: draft.lines[2].replace('Phone: ', ''),
        service: draft.lines[3].replace('Service required: ', ''),
        message: draft.lines.slice(5).join('\n'),
      })

      const response = await fetch(`https://formsubmit.co/ajax/${email}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8',
          Accept: 'application/json',
        },
        body: payload.toString(),
      })

      const data = await response.json().catch(() => null)

      if (!response.ok || data?.success === 'false') {
        throw new Error(data?.message || 'Email delivery failed')
      }

      setStatus({
        type: 'success',
        message: 'Your enquiry email has been sent to info@mpmanyikeattorneys.co.za.',
      })
      form.reset()
    } catch (error) {
      const message = error instanceof Error ? error.message : ''
      const activationHint =
        'If this is the first email test, open info@mpmanyikeattorneys.co.za and confirm the FormSubmit activation email, then try again.'

      setStatus({
        type: 'error',
        message: message
          ? `Your enquiry email could not be sent right now. ${activationHint}`
          : `Your enquiry email could not be sent right now. ${activationHint}`,
      })
    } finally {
      setIsSendingEmail(false)
    }
  }

  function showMapToast() {
    setMapToastVisible(true)
  }

  function hideMapToast() {
    setMapToastVisible(false)
  }

  return (
    <div className="site-shell">
      <header className={`site-header${isHeaderVisible ? ' is-visible' : ' is-hidden'}`}>
        <a className="brand-lockup" href="#home" aria-label="MP Manyike Attorneys Inc. home" onClick={(event) => scrollToSection(event, 'home', 28)}>
          <img className="brand-image" src="/logo.jpeg" alt="MP Manyike Attorneys Inc." />
        </a>

        <nav className="site-nav" aria-label="Main navigation">
          <a href="#home" onClick={(event) => scrollToSection(event, 'home', 28)}>Home</a>
          <a href="#services-start" onClick={(event) => scrollToSection(event, 'services-start', 34)}>Services</a>
          <a href="#contact-start" onClick={(event) => scrollToSection(event, 'contact-start', 34)}>Contact</a>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-main">
            <div className="hero-copy">
              <h1>Practical, proactive legal support for everyday life.</h1>
              <p className="hero-summary">
                MP Manyike Attorneys Inc. assists individuals, families, and businesses with estates, property law,
                contracts, family law, civil matters, and general legal advice. The approach stays personal, direct,
                and focused on moving your matter forward properly.
              </p>

              <p className="hero-about-copy">
                The firm provides broad legal support while keeping the client journey simple: clear guidance, steady
                communication, and practical next steps when they matter most.
              </p>

              <div className="hero-actions">
                <a className="button button-primary" href="#contact-start" onClick={(event) => scrollToSection(event, 'contact-start', 34)}>
                  Request a consultation
                </a>
                <a className="button button-secondary" href="#services-start" onClick={(event) => scrollToSection(event, 'services-start', 34)}>
                  View legal services
                </a>
              </div>
            </div>

            <aside className="hero-contact-card">
              <div className="hero-contact-head">
                <div>
                  <p className="panel-label">Your legal contact</p>
                  <div className="hero-contact-logo-wrap hero-contact-logo-banner">
                    <img className="hero-contact-logo" src="/logo.jpeg" alt="MP Manyike Attorneys Inc." />
                  </div>
                  <p className="hero-contact-copy">
                    Professional legal support with direct communication and careful attention to each matter.
                  </p>
                </div>
              </div>

              <ul className="hero-highlight-list">
                {heroHighlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              <div className="hero-contact-grid">
                {contactOptions.map((item) => (
                  <article className="hero-contact-item" key={item.label}>
                    <span>{item.label}</span>
                    {item.href ? (
                      <a href={item.href} target={item.href.startsWith('https') ? '_blank' : undefined} rel={item.href.startsWith('https') ? 'noreferrer' : undefined}>
                        {item.value}
                      </a>
                    ) : (
                      <strong>{item.value}</strong>
                    )}
                  </article>
                ))}
              </div>
            </aside>
          </div>
        </section>

        <section className="section services-section">
          <div className="services-layout" id="services-start">
            <div className="section-intro compact-intro services-intro">
              <h2>Services</h2>
            </div>

            <div className="services-compact-layout">
              <div className="service-circle-grid" role="tablist" aria-label="Services list">
                {services.map((service, index) => (
                  <button
                    key={service.title}
                    className={`service-circle-card${index === selectedServiceIndex ? ' is-active' : ''}`}
                    type="button"
                    role="tab"
                    aria-selected={index === selectedServiceIndex}
                    onClick={() => setSelectedServiceIndex(index)}
                  >
                    <span className={`service-icon-badge service-tone-${service.tone}`}>
                      <Icon name={service.icon} className="service-icon" />
                    </span>
                    <span>{service.title}</span>
                  </button>
                ))}
              </div>

              <article key={selectedServiceIndex} className="service-spotlight-card" aria-live="polite">
                <p className="section-label">Selected service</p>
                <h3>{services[selectedServiceIndex].title}</h3>
                <p className="service-spotlight-summary">{services[selectedServiceIndex].summary}</p>
                <p>{services[selectedServiceIndex].details}</p>
              </article>
            </div>
          </div>
        </section>

        <section className="section why-section">
          <div className="section-intro compact-intro">
            <p className="section-label">Why clients choose us</p>
            <h2>Simple, direct, and professional support from first contact.</h2>
          </div>

          <div className="why-grid">
            <article className="why-card">
              <span>01</span>
              <h3>Clear communication</h3>
              <p>You should understand what is happening, what it means, and what comes next.</p>
            </article>
            <article className="why-card">
              <span>02</span>
              <h3>Practical solutions</h3>
              <p>The focus stays on legally sound outcomes that make sense in the real world.</p>
            </article>
            <article className="why-card">
              <span>03</span>
              <h3>Efficient support</h3>
              <p>Matters are handled with discipline and urgency instead of unnecessary complexity.</p>
            </article>
            <article className="why-card">
              <span>04</span>
              <h3>Reliable service</h3>
              <p>Clients receive professional attention across personal, family, and business matters.</p>
            </article>
          </div>
        </section>

        <section className="section contact-section">
          <div className="contact-top-grid" id="contact-start">
            <form className="contact-enquiry-card">
              <p className="section-label">Contact us</p>
              <h2>Enquire by WhatsApp or email.</h2>
              <p className="contact-enquiry-copy">Choose whether to send your enquiry through WhatsApp or prepare it as an email.</p>
              <div className="contact-form-grid">
                <label>
                  Full name
                  <input name="name" type="text" placeholder="Your full name" required />
                </label>
                <label>
                  Email address
                  <input name="email" type="email" placeholder="you@example.com" required />
                </label>
                <label>
                  Phone number
                  <input name="phone" type="tel" placeholder="081 899 4659" required />
                </label>
                <label>
                  Service needed
                  <select name="service" defaultValue="" required>
                    <option value="" disabled>
                      Select a legal service
                    </option>
                    {services.map((service) => (
                      <option key={service.title} value={service.title}>
                        {service.title}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="form-full">
                  Brief description
                  <textarea
                    name="details"
                    rows="5"
                    placeholder="Tell us about the matter and your preferred contact method."
                    required
                  />
                </label>
              </div>
              <div className="enquiry-actions">
                <button className="button button-whatsapp submit-button" type="button" onClick={(event) => handleConsultationChannel(event, 'whatsapp')}>
                  <Icon name="whatsapp" className="button-icon" />
                  Send via WhatsApp
                </button>
                <button className="button button-secondary submit-button" type="button" onClick={(event) => handleConsultationChannel(event, 'email')} disabled={isSendingEmail}>
                  <Icon name="mail" className="button-icon" />
                  {isSendingEmail ? 'Sending enquiry email...' : 'Send enquiry email'}
                </button>
              </div>
              {status ? <p className={`form-status form-status-${status.type}`}>{status.message}</p> : null}
            </form>
          </div>

          <div className="contact-detail-grid">
            {contactOptions.map((item) => (
              <article className="contact-detail-card" key={`contact-${item.label}`}>
                <span>{item.label}</span>
                {item.href ? (
                  <a
                    href={item.href}
                    target={item.href.startsWith('https') ? '_blank' : undefined}
                    rel={item.href.startsWith('https') ? 'noreferrer' : undefined}
                    onMouseEnter={item.label === 'Address' ? showMapToast : undefined}
                    onMouseLeave={item.label === 'Address' ? hideMapToast : undefined}
                    onFocus={item.label === 'Address' ? showMapToast : undefined}
                    onBlur={item.label === 'Address' ? hideMapToast : undefined}
                  >
                    {item.value}
                  </a>
                ) : (
                  <strong>{item.value}</strong>
                )}
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-brand-block">
          <img className="footer-logo" src="/logo.jpeg" alt="MP Manyike Attorneys Inc." />
          <p className="footer-brand-copy">
            MP Manyike Attorneys Inc. provides practical legal support across estates, property, contracts, family law,
            civil matters, and general legal advice.
          </p>
          <a className="footer-primary-link" href={`https://wa.me/${phoneRaw}`} target="_blank" rel="noreferrer">
            Enquire on WhatsApp
          </a>
        </div>

        <div className="footer-grid">
          <div className="footer-column">
            <p className="footer-heading">Quick links</p>
            <a href="#home" onClick={(event) => scrollToSection(event, 'home', 28)}>Home</a>
            <a href="#services-start" onClick={(event) => scrollToSection(event, 'services-start', 34)}>Services</a>
            <a href="#contact-start" onClick={(event) => scrollToSection(event, 'contact-start', 34)}>Contact</a>
          </div>

          <div className="footer-column">
            <p className="footer-heading">Contact</p>
            <a href={`https://wa.me/${phoneRaw}`} target="_blank" rel="noreferrer">
              WhatsApp: {phoneDisplay}
            </a>
            <a href={`tel:${phoneDisplay.replace(/\s+/g, '')}`}>Call: {phoneDisplay}</a>
            <a href={`mailto:${email}`}>{email}</a>
            <a
              className="footer-map-link"
              href={mapsUrl}
              target="_blank"
              rel="noreferrer"
              onMouseEnter={showMapToast}
              onMouseLeave={hideMapToast}
              onFocus={showMapToast}
              onBlur={hideMapToast}
            >
              <Icon name="map" className="footer-link-icon" />
              {address}
            </a>
          </div>

          <div className="footer-column">
            <p className="footer-heading">Practice areas</p>
            {services.slice(0, 5).map((service) => (
              <p key={`footer-${service.title}`}>{service.title}</p>
            ))}
          </div>
        </div>

        <div className="footer-bottom">
          <p>Created by Cloud2Tech.co.za</p>
          <p>© {new Date().getFullYear()} MP Manyike Attorneys Inc. All rights reserved.</p>
        </div>
      </footer>

      <div className={`map-toast${mapToastVisible ? ' is-visible' : ''}`} role="status" aria-live="polite">
        View on maps
      </div>
    </div>
  )
}
