import { useState, type FormEvent, type PointerEvent } from 'react'
import { Link } from 'react-router'
import { Icon, type IconName } from '@/shared/ui'
import { Brand, Header, Orbit } from '@/widgets/site-shell'
import { mark, type Site } from '@/shared/config'
import type { Copy, Language } from '@/shared/i18n'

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

export function Landing({ site, language }: { site: Site; language: Language }) {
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
        <div><Brand to={link('/')} /><p>{copy.footerText}</p></div>
        <div className="footer-links"><h3>{copy.product}</h3><Link to={link('/#features')}>{copy.features}</Link><button className="text-button" onClick={() => open('pricing')}>{copy.pricing}</button><button className="text-button" onClick={() => open('faq')}>{copy.faq}</button></div>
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
          {(['ru', 'en'] as const).map(code => <Link key={code} to={code === 'ru' ? '/' : `/?lang=${code}`} hrefLang={code} aria-current={language === code ? 'true' : undefined}>{code.toUpperCase()}</Link>)}
        </div>
      </div>
    </footer>
  )
}
