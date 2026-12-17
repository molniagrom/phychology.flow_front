import { useEffect, useState } from 'react'
import { useLocation } from 'react-router'
import { SiteDialog } from '@/widgets/site-shell'
import { type Panel, type Site } from '@/shared/config'
import { AppRoutes } from './routes'
import { useSiteLocale } from './useSiteLocale'
import './styles/App.css'

export default function App() {
  const [panel, setPanel] = useState<Panel | null>(null)
  const { language, copy, link } = useSiteLocale()
  const site: Site = { copy, link, open: setPanel }

  const location = useLocation()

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
