import { useEffect, useRef, useState, type FormEvent, type PointerEvent, type ReactNode } from 'react'
import { translations, type Copy, type Language } from './copy'
import { Dashboard } from './Dashboard'

import { Icon, type IconName } from './Icon'
import './App.css'

type Page = 'landing' | 'login' | 'register'
type Panel = 'demo' | 'pricing' | 'about' | 'faq' | 'contact' | 'forgot'
type Site = { copy: Copy; link: (path: string) => string; open: (panel: Panel) => void }

const mark = `${import.meta.env.BASE_URL}theraflow.png`
const dashboardPath = '/psychologist/dashboard'

function Brand({ href }: { href: string }) {
  return <a className="brand" href={href}><img src={mark} alt="" /><span>Phychology<br />Flow</span></a>
}

function Header({ page, site }: { page: Page; site: Site }) {
  const { copy, link, open } = site
  const [menuOpen, setMenuOpen] = useState(false)
  const isRegistration = page === 'register'
  return (
    <header className="header">
      <div className="shell header-inner">
        <Brand href={link('/')} />
        {isRegistration && <span className="brand-tagline">{copy.tagline}</span>}
        <button className="menu-toggle" type="button" aria-label={copy.menu} aria-expanded={menuOpen} aria-controls="main-navigation" onClick={() => setMenuOpen(!menuOpen)}>
          <Icon name={menuOpen ? 'close' : 'menu'} />
        </button>
        <nav className={menuOpen ? 'navigation is-open' : 'navigation'} id="main-navigation" aria-label={copy.navigation} onClick={() => setMenuOpen(false)}>
          <a href={link('/#features')}>{copy.features}</a>
          {!isRegistration && <a href={link('/#workflow')}>{copy.workflow}</a>}
          {!isRegistration && <a href={link('/#audience')}>{copy.audience}</a>}
          <button type="button" className="text-button" onClick={() => open('pricing')}>{copy.pricing}</button>
          {isRegistration && <button type="button" className="text-button" onClick={() => open('about')}>{copy.about}</button>}
          <div className="header-actions">
            <a className="button button-outline" href={link('/login')} aria-current={page === 'login' ? 'page' : undefined}>{copy.login}</a>
            {!isRegistration && <a className="button button-gold" href={link('/register')}>{copy.register}</a>}
          </div>
        </nav>
      </div>
    </header>
  )
}

function Orbit({ className = '' }: { className?: string }) {
  return <div className={`orbit ${className}`} aria-hidden="true" />
}

function HeroPreview({ copy }: { copy: Copy }) {
  const sideIcons: IconName[] = ['user', 'calendar', 'chart', 'chat']
  const [introComplete, setIntroComplete] = useState(false)

  function movePointer(event: PointerEvent<HTMLDivElement>) {
    if (!introComplete || event.pointerType !== 'mouse') return

    const art = event.currentTarget
    const bounds = art.getBoundingClientRect()
    const x = Math.max(0, Math.min(1, (event.clientX - bounds.left) / bounds.width))
    const y = Math.max(0, Math.min(1, (event.clientY - bounds.top) / bounds.height))
    const horizontal = 2 * x - 1
    const vertical = 2 * y - 1
    const radius = Math.max(1, Math.hypot(horizontal, vertical))

    art.style.setProperty('--tilt-x', `${-3 * vertical / radius}deg`)
    art.style.setProperty('--tilt-y', `${3 * horizontal / radius}deg`)
    art.style.setProperty('--glint-x', `${x * 100}%`)
    art.style.setProperty('--glint-y', `${y * 100}%`)
    art.dataset.tracking = 'true'
  }

  function resetPointer(event: PointerEvent<HTMLDivElement>) {
    const art = event.currentTarget
    delete art.dataset.tracking
    art.style.removeProperty('--tilt-x')
    art.style.removeProperty('--tilt-y')
  }

  return (
    <div className="hero-art" aria-hidden="true" onPointerMove={movePointer} onPointerLeave={resetPointer} onPointerCancel={resetPointer}>
      <Orbit className="hero-orbit" />
      <div className="hero-sweep" />
      <div className="preview">
        <div className="window-controls"><i /><i /><i /></div>
        <div className="preview-content">
          <div className="preview-rail">{sideIcons.map(icon => <span key={icon}><Icon name={icon} /></span>)}</div>
          <div className="preview-tasks">
            <strong>{copy.tasks}</strong>
            {copy.examples.slice(0, 3).map((task, index) => (
              <div className={index === 0 ? 'preview-task checked' : 'preview-task'} key={task}>
                <span className="task-box">{index === 0 && <Icon name="check" />}</span>
                <b>{task}</b><Icon name="chevron" />
              </div>
            ))}
          </div>
          <div className="preview-progress">
            <strong>{copy.progress}</strong>
            <div
              className="progress-ring"
              onAnimationStart={event => {
                if (event.animationName === 'preview-progress') setIntroComplete(false)
              }}
              onAnimationEnd={event => {
                if (event.animationName === 'preview-progress') setIntroComplete(true)
              }}
            >
              <b className="progress-value" />
            </div>
            <div className="preview-bars"><i /><i /><i /><i /><i /></div>
          </div>
        </div>
      </div>
    </div>
  )
}

const stepIcons: IconName[] = ['userPlus', 'list', 'clipboard', 'chart']
const featureIcons: IconName[] = ['list', 'chart', 'users', 'shield']
const audienceIcons: IconName[] = ['brain', 'users', 'graduate']

function Landing({ site, language }: { site: Site; language: Language }) {
  const { copy, open } = site
  return (
    <div className="landing">
      <Header site={site} page="landing" />
      <main>
        <div className="hero-surface">
          <section className="shell hero" aria-labelledby="hero-title">
            <div className="hero-copy">
              <p className="hero-badge">{copy.badge}</p>
              <h1 id="hero-title">{copy.headline.map(line => <span key={line}>{line}</span>)}</h1>
              <p className="hero-intro">{copy.intro}</p>
              <div className="hero-actions">
                <button className="button button-outline" type="button" onClick={() => open('demo')}><Icon name="play" />{copy.demo}</button>
              </div>
            </div>
            <HeroPreview copy={copy} />
            <ul className="hero-benefits">{copy.benefits.map(benefit => <li key={benefit}><Icon name="check" />{benefit}</li>)}</ul>
          </section>
        </div>
        <section className="workflow-section" id="workflow" aria-labelledby="workflow-title">
          <div className="shell">
            <h2 id="workflow-title">{copy.workflowTitle}</h2>
            <ol className="steps">
              {copy.steps.map(([title, body], index) => (
                <li key={title}>
                  <div className="tile step-icon"><Icon name={stepIcons[index]} /></div>
                  <div className="step-copy"><span className="step-number" aria-hidden="true">{index + 1}</span><div><h3>{title}</h3><p>{body}</p></div></div>
                  {index < copy.steps.length - 1 && <span className="step-arrow"><Icon name="arrow" /></span>}
                </li>
              ))}
            </ol>
          </div>
        </section>
        <section className="shell feature-section" id="features" aria-labelledby="features-title">
          <h2 id="features-title">{copy.featuresTitle}</h2>
          <p className="features-intro">{copy.featuresIntro}</p>
          <div className="feature-grid">
            {copy.featureCards.map(([title, body], index) => (
              <article className="feature-card" key={title}><div className="feature-icon"><Icon name={featureIcons[index]} /></div><h3>{title}</h3><p>{body}</p></article>
            ))}
          </div>
        </section>
        <section className="shell">
          <div className="cta">
            <Orbit />
            <img src={mark} alt="" />
            <div><h2>{copy.cta}</h2><p>{copy.ctaBody}</p></div>
          </div>
        </section>
        <section className="shell audience-section" id="audience" aria-labelledby="audience-title">
          <h2 id="audience-title">{copy.audienceTitle}</h2>
          <div className="audience-grid">
            {copy.audiences.map(([title, body], index) => (
              <article className="audience-card" key={title}><div className="tile"><Icon name={audienceIcons[index]} /></div><div><h3>{title}</h3><p>{body}</p></div></article>
            ))}
          </div>
        </section>
      </main>
      <Footer site={site} language={language} />
    </div>
  )
}

function Footer({ site, language }: { site: Site; language: Language }) {
  const { copy, link, open } = site
  const [submitted, setSubmitted] = useState(false)
  function subscribe(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    event.currentTarget.reset()
    setSubmitted(true)
  }
  return (
    <footer className="shell footer">
      <div className="footer-grid">
        <div><Brand href={link('/')} /><p>{copy.footerText}</p></div>
        <div className="footer-links"><h3>{copy.product}</h3><a href="#features">{copy.features}</a><button className="text-button" onClick={() => open('pricing')}>{copy.pricing}</button><button className="text-button" onClick={() => open('faq')}>{copy.faq}</button></div>
        <div className="footer-links"><h3>{copy.company}</h3><button className="text-button" onClick={() => open('about')}>{copy.about}</button><button className="text-button" onClick={() => open('contact')}>{copy.contact}</button></div>
        <div>
          <h3>{copy.newsletter}</h3>
          <form className="newsletter" onSubmit={subscribe} onInput={() => setSubmitted(false)}>
            <input type="email" name="email" autoComplete="email" aria-label={copy.yourEmail} placeholder={copy.yourEmail} required />
            <button className="button button-gold" aria-label={copy.subscribe}><Icon name="arrow" /></button>
          </form>
          {submitted && <p className="footer-status" role="status">{copy.newsletterForm}</p>}
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2026 Phychology Flow</span>
        <div className="languages" aria-label={copy.language}>
          {(['ru', 'en'] as const).map(code => <a key={code} href={code === 'ru' ? '/' : `/?lang=${code}`} hrefLang={code} aria-current={language === code ? 'true' : undefined}>{code.toUpperCase()}</a>)}
        </div>
      </div>
    </footer>
  )
}

function Field({ label, placeholder, name, type, icon, autoComplete, end }: {
  label: string; placeholder: string; name: string; type: string; icon: IconName; autoComplete: string; end?: ReactNode
}) {
  return (
    <div className="field">
      <label htmlFor={name}>{label}</label>
      <div className="input-shell">
        <Icon name={icon} />
        <input id={name} name={name} type={type} autoComplete={autoComplete} placeholder={placeholder} pattern={name === 'name' ? '.*\\S.*' : undefined} required />
        {end}
      </div>
    </div>
  )
}

function AuthPage({ page, site }: { page: 'login' | 'register'; site: Site }) {
  const { copy, link, open } = site
  const registration = page === 'register'
  const [visible, setVisible] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    event.currentTarget.reset()
    if (!registration) {
      window.location.assign(link(dashboardPath))
      return
    }
    setVisible(false)
    setSubmitted(true)
  }

  return (
    <div className={`auth-page ${page}`}>
      <Header page={page} site={site} />
      <main className="auth-main">
        <Orbit className="auth-orbit orbit-one" />
        <Orbit className="auth-orbit orbit-two" />
        <section className="auth-card" aria-labelledby="auth-title">
          <img className="auth-mark" src={mark} alt="" />
          <h1 id="auth-title">{registration ? copy.registerTitle : copy.loginTitle}</h1>
          <form className="auth-form" noValidate={!registration} onSubmit={submit} onInput={() => setSubmitted(false)}>
            {registration && <Field name="name" type="text" icon="user" label={copy.name} placeholder={copy.enterName} autoComplete="name" />}
            <Field name="email" type="email" icon="mail" label={copy.email} placeholder={copy.enterEmail} autoComplete="email" />
            <Field name="password" type={visible ? 'text' : 'password'} icon="lock" label={copy.password} placeholder={registration ? copy.createPassword : copy.enterPassword} autoComplete={registration ? 'new-password' : 'current-password'} end={
              <button className="icon-button" type="button" aria-label={visible ? copy.hidePassword : copy.showPassword} onClick={() => setVisible(!visible)}><Icon name={visible ? 'eyeOff' : 'eye'} /></button>
            } />
            <button className="button button-gold auth-submit">{registration ? copy.register : copy.login}</button>
          </form>
          {submitted && <p className="form-status" role="status">{copy.demoForm}</p>}
          {!registration && <button className="text-button forgot" type="button" onClick={() => open('forgot')}>{copy.forgot}</button>}
          <p className="switch-auth">{registration ? copy.hasAccount : copy.noAccount}{' '}<a href={link(registration ? '/login' : '/register')}>{registration ? copy.login : copy.register}</a></p>
        </section>
      </main>
    </div>
  )
}

function Demo({ copy }: { copy: Copy }) {
  const [completed, setCompleted] = useState([true, true, true, false])
  const percent = completed.filter(Boolean).length / completed.length * 100
  return (
    <>
      <p>{copy.demoText}</p>
      <div className="demo-tasks">
        {copy.examples.map((task, index) => <label key={task}><input type="checkbox" checked={completed[index]} onChange={() => setCompleted(completed.map((value, i) => i === index ? !value : value))} />{task}</label>)}
      </div>
      <label className="demo-progress">{copy.progress} <b>{percent}%</b><progress max="100" value={percent} /></label>
    </>
  )
}

function PasswordRecovery({ copy }: { copy: Copy }) {
  const [submitted, setSubmitted] = useState(false)
  return (
    <form className="recovery-form" onSubmit={event => { event.preventDefault(); event.currentTarget.reset(); setSubmitted(true) }} onInput={() => setSubmitted(false)}>
      <Field name="reset-email" type="email" icon="mail" label={copy.email} placeholder={copy.enterEmail} autoComplete="email" />
      <button className="button button-gold">{copy.reset}</button>
      {submitted && <p className="form-status" role="status">{copy.resetForm}</p>}
    </form>
  )
}

function SiteDialog({ panel, site, onClose }: { panel: Panel; site: Site; onClose: () => void }) {
  const { copy } = site
  const dialog = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    dialog.current?.showModal()
  }, [])
  const title = { demo: copy.demo, pricing: copy.pricing, about: copy.about, faq: copy.faq, contact: copy.contact, forgot: copy.resetTitle }[panel]
  const content = {
    demo: <Demo copy={copy} />,
    pricing: <p>{copy.prices}</p>,
    about: <p>{copy.aboutText}</p>,
    faq: <p>{copy.faqText}</p>,
    contact: <p>{copy.contactText}</p>,
    forgot: <PasswordRecovery copy={copy} />,
  }[panel]

  return (
    <dialog className="site-dialog" ref={dialog} onClose={onClose} aria-labelledby="dialog-title">
      <button className="icon-button dialog-close" type="button" onClick={() => dialog.current?.close()} aria-label={copy.close}><Icon name="close" /></button>
      <h2 id="dialog-title">{title}</h2>
      {content}
    </dialog>
  )
}

export default function App() {
  const [panel, setPanel] = useState<Panel | null>(null)
  const pathname = window.location.pathname.replace(/\/+$/, '')
  const page = pathname === '/psychologist/mobile' ? 'mobile' : pathname === dashboardPath ? 'dashboard' : pathname === '/login' ? 'login' : pathname === '/register' ? 'register' : 'landing'
  const locale = new URLSearchParams(window.location.search).get('lang')
  const language = locale === 'en' ? locale : 'ru'
  const copy = translations[language]
  const site: Site = {
    copy,
    link: path => {
      if (language === 'ru') return path
      const [route, hash] = path.split('#')
      return `${route}?lang=${language}${hash ? '#' + hash : ''}`
    },
    open: setPanel,
  }

  useEffect(() => {
    document.documentElement.lang = language
    const title = { login: copy.loginTitle, register: copy.registerTitle, dashboard: copy.dashboardTitle, mobile: copy.dashboardTitle, landing: copy.badge }[page]
    document.title = `Phychology Flow — ${title}`
  }, [copy, language, page])



  if (page === 'dashboard' || page === 'mobile') {
    return <Dashboard language={language} brand={<Brand href={site.link('/')} />} mark={mark} dashboardLink={site.link(dashboardPath)} loginLink={site.link('/login')} />
  }

  return (
    <>
      {page === 'landing' ? <Landing site={site} language={language} /> : <AuthPage page={page} site={site} />}
      {panel && <SiteDialog panel={panel} site={site} onClose={() => setPanel(null)} />}
    </>
  )
}



