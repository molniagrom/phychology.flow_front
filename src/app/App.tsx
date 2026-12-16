import { useEffect, useState } from 'react'
import { createPath, parsePath, useLocation, useSearchParams } from 'react-router'
import { translations } from '@/shared/i18n'
import { SiteDialog } from '@/widgets/site-shell'
import { type Panel, type Site } from '@/shared/config'
import { AppRoutes } from './routes'
import './styles/App.css'

export default function App() {
  const [panel, setPanel] = useState<Panel | null>(null)
  const [searchParams] = useSearchParams()
  const location = useLocation()
  const locale = searchParams.get('lang')
  const language = locale === 'en' ? locale : 'ru'
  const copy = translations[language]
  const site: Site = {
    copy,
    link: path => {
      const target = parsePath(path)
      const params = new URLSearchParams(target.search)
      if (language === 'en') params.set('lang', language)
      return createPath({ ...target, search: params.toString() ? `?${params}` : '' })
    },
    open: setPanel,
  }

  useEffect(() => {
    document.documentElement.lang = language
  }, [language])

  useEffect(() => {
    if (!location.hash) return
    const target = document.getElementById(location.hash.slice(1))
    target?.scrollIntoView()
  }, [location.pathname, location.hash])

  return (
    <>
      <AppRoutes site={site} language={language} />
      {panel && <SiteDialog panel={panel} site={site} onClose={() => setPanel(null)} />}
    </>
  )
}
