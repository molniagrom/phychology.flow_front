import { useEffect, useRef, useState, type ReactNode } from 'react'
import { translations, type Language } from './copy'
import { dashboardCopy } from './dashboardCopy'
import { Icon, type IconName } from './Icon'
import './Dashboard.css'

const navIcons: IconName[] = ['home', 'users', 'squareCheck', 'layers', 'chart', 'settings']
const quickIcons: IconName[] = ['plus', 'layers', 'calendar', 'chart']
const metrics = [
  { icon: 'users', value: '12', delta: '+2', color: 'gold' },
  { icon: 'squareCheck', value: '34', delta: '+6', color: 'blue' },
  { icon: 'chart', value: '78%', color: 'blue' },
  { icon: 'calendar', value: '5', color: 'gold' },
] as const
const clients = [
  { progress: 80, color: 'green' },
  { progress: 60, color: 'blue' },
  { progress: 100, color: 'gold' },
  { progress: 40, color: 'blue' },
] as const
const taskIcons = [
  { icon: 'sprout', color: 'gold' },
  { icon: 'heart', color: 'coral' },
  { icon: 'brain', color: 'blue' },
] as const

type DashboardProps = {
  language: Language
  brand: ReactNode
  mark: string
  dashboardLink: string
  loginLink: string
}

export function Dashboard({ language, brand, mark, dashboardLink, loginLink }: DashboardProps) {
  const copy = dashboardCopy[language]
  const { close, menu, navigation } = translations[language]
  const [menuOpen, setMenuOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [checked, setChecked] = useState([false, false, true])
  const [notice, setNotice] = useState('')
  const search = useRef<HTMLInputElement>(null)
  const dialog = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    function focusSearch(event: KeyboardEvent) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k' && !dialog.current?.open) {
        event.preventDefault()
        search.current?.focus()
      }
    }
    window.addEventListener('keydown', focusSearch)
    return () => window.removeEventListener('keydown', focusSearch)
  }, [])

  function showNotice(title: string) {
    setNotice(title)
    setMenuOpen(false)
    dialog.current?.showModal()
  }

  const navLabels = [copy.home, copy.clients, copy.assignments, copy.templates, copy.analytics, copy.settings]
  const term = query.trim().toLocaleLowerCase(language)
  const matches = (value: string) => value.toLocaleLowerCase(language).includes(term)

  return (
    <div className="dashboard">
      <aside className={menuOpen ? 'dashboard-sidebar is-open' : 'dashboard-sidebar'} id="dashboard-sidebar">
        {brand}
        <nav aria-label={navigation}>
          <a className="dashboard-nav-item" href={dashboardLink} aria-current="page"><Icon name={navIcons[0]} />{navLabels[0]}</a>
          {navLabels.slice(1).map((label, index) => (
            <button className="dashboard-nav-item" key={label} type="button" onClick={() => showNotice(label)}><Icon name={navIcons[index + 1]} />{label}</button>
          ))}
        </nav>
        <section className="dashboard-upgrade" aria-labelledby="dashboard-pro">
          <h2 id="dashboard-pro"><Icon name="crown" />Pro</h2>
          <p>{copy.proBody}</p>
          <button className="button button-gold" type="button" onClick={() => showNotice(copy.upgrade)}>{copy.upgrade}<Icon name="arrow" /></button>
        </section>
      </aside>

      <header className="dashboard-topbar">
        <button className="icon-button dashboard-menu" type="button" aria-label={menu} aria-expanded={menuOpen} aria-controls="dashboard-sidebar" onClick={() => setMenuOpen(!menuOpen)}><Icon name={menuOpen ? 'close' : 'menu'} /></button>
        <div className="dashboard-search" role="search">
          <Icon name="search" />
          <input ref={search} type="search" aria-label={copy.search} placeholder={copy.search} value={query} onChange={event => setQuery(event.currentTarget.value)} />
          <kbd>Ctrl + K</kbd>
        </div>
        <div className="dashboard-user">
          <button className="icon-button dashboard-bell" type="button" aria-label={copy.notifications} onClick={() => showNotice(copy.notifications)}><Icon name="bell" /></button>
          <details className="dashboard-profile">
            <summary aria-label={copy.name}>
              <img src={`${import.meta.env.BASE_URL}demo-profile.png`} width="58" height="58" alt="" />
              <span className="dashboard-profile-name"><b>{copy.name}</b><span>{copy.specialist}</span></span>
              <span className="dashboard-profile-chevron"><Icon name="chevron" /></span>
            </summary>
            <a className="dashboard-sign-out" href={loginLink}>{copy.signOut}</a>
          </details>
        </div>
      </header>

      <main className="dashboard-main">
        <div className="dashboard-welcome">
          <div><h1>{copy.welcome} <span aria-hidden="true">👋</span></h1><p>{copy.summary}</p></div>
          <button className="button button-gold" type="button" onClick={() => showNotice(copy.addClient)}><Icon name="plus" />{copy.addClient}</button>
        </div>

        <ul className="dashboard-metrics">
          {metrics.map((metric, index) => (
            <li className="dashboard-card dashboard-metric" key={metric.icon}>
              <span className={`dashboard-tile ${metric.color}`}><Icon name={metric.icon} /></span>
              <span><strong>{metric.value}</strong><span className="dashboard-metric-label">{copy.metrics[index]}{metric.icon === 'chart' && <span title={copy.progressInfo}><Icon name="info" /></span>}</span></span>
              {'delta' in metric && <span className="dashboard-delta"><Icon name="up" />{metric.delta}</span>}
            </li>
          ))}
        </ul>

        <div className="dashboard-lists">
          <section className="dashboard-card dashboard-list-card" aria-labelledby="dashboard-clients">
            <div className="dashboard-card-heading">
              <h2 id="dashboard-clients">{copy.myClients} (12)</h2>
              <button className="text-button" type="button" onClick={() => showNotice(copy.allClients)}>{copy.allClients}<Icon name="arrow" /></button>
            </div>
            <ul className="dashboard-client-list">
              {clients.map(({ progress, color }, index) => {
                const name = copy.clientNames[index]
                return matches(name) && (
                  <li key={name}>
                    <button className="dashboard-client" type="button" onClick={() => showNotice(name)}>
                      <span className={`dashboard-initial ${color}`} aria-hidden="true">{name.charAt(0)}</span>
                      <span className="dashboard-client-meta"><b>{name}</b><span><Icon name="calendar" />{copy.nextSession}: {copy.sessions[index] ?? copy.notScheduled}</span></span>
                      <span className="dashboard-client-progress"><progress className={color} value={progress} max={100} aria-label={copy.progressInfo} /><b>{progress}%</b></span>
                      <span className="dashboard-client-chevron"><Icon name="chevron" /></span>
                    </button>
                  </li>
                )
              })}
            </ul>
            {term && !copy.clientNames.some(matches) && <p className="dashboard-empty">{copy.noMatches}</p>}
          </section>

          <section className="dashboard-card dashboard-list-card" aria-labelledby="dashboard-tasks">
            <div className="dashboard-card-heading">
              <h2 id="dashboard-tasks">{copy.todayAssignments} <span className="dashboard-task-count">{taskIcons.length}</span></h2>
              <button className="text-button" type="button" onClick={() => showNotice(copy.allAssignments)}>{copy.allAssignments}<Icon name="arrow" /></button>
            </div>
            <ul className="dashboard-task-list">
              {taskIcons.map(({ icon, color }, index) => {
                const title = copy.taskNames[index]
                const name = copy.clientNames[index]
                return (matches(title) || matches(name)) && (
                  <li key={icon}>
                    <label className={checked[index] ? 'dashboard-task is-completed' : 'dashboard-task'}>
                      <span className="dashboard-checkbox">
                        <input type="checkbox" aria-label={title} checked={checked[index]} onChange={event => {
                          const completed = event.currentTarget.checked
                          setChecked(values => values.map((value, position) => index === position ? completed : value))
                        }} />
                        <Icon name="check" />
                      </span>
                      <span className={`dashboard-tile ${color}`}><Icon name={icon} /></span>
                      <span className="dashboard-task-meta"><b>{title}</b><span>{name}</span></span>
                      <span className="dashboard-task-status">{checked[index] && <Icon name="check" />}{checked[index] ? copy.completed : copy.today}</span>
                    </label>
                  </li>
                )
              })}
            </ul>
            {term && !copy.taskNames.some((title, index) => matches(title) || matches(copy.clientNames[index])) && <p className="dashboard-empty">{copy.noMatches}</p>}
          </section>
        </div>

        <div className="dashboard-bottom">
          <section className="dashboard-card dashboard-quick" aria-labelledby="dashboard-quick">
            <h2 id="dashboard-quick">{copy.quickActions}</h2>
            <div className="dashboard-quick-grid">
              {copy.actions.map((action, index) => <button key={action} className={`dashboard-tile ${index === 0 ? 'gold' : 'blue'}`} type="button" onClick={() => showNotice(action)}><Icon name={quickIcons[index]} /><span>{action}</span></button>)}
            </div>
          </section>
          <section className="dashboard-promo" aria-labelledby="dashboard-promo">
            <img src={mark} alt="" />
            <div><h2 id="dashboard-promo">{copy.promoTitle}</h2><p>{copy.promoBody}</p></div>
          </section>
        </div>
      </main>

      <dialog className="site-dialog" ref={dialog} aria-labelledby="dashboard-dialog-title">
        <button className="icon-button dialog-close" type="button" onClick={() => dialog.current?.close()} aria-label={close}><Icon name="close" /></button>
        <h2 id="dashboard-dialog-title">{notice}</h2>
        <p>{copy.demoNotice}</p>
      </dialog>
    </div>
  )
}
