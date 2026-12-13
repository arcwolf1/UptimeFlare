import { MaintenanceConfig, MonitorTarget } from '@/types/config'
import { IconCircleCheck, IconAlertCircle } from '@tabler/icons-react'
import { useEffect, useState } from 'react'
import MaintenanceAlert from './MaintenanceAlert'
import { pageConfig } from '@/uptime.config'
import { useTranslation } from 'react-i18next'

function useWindowVisibility() {
  const [isVisible, setIsVisible] = useState(true)
  useEffect(() => {
    const handleVisibilityChange = () => setIsVisible(document.visibilityState === 'visible')
    document.addEventListener('visibilitychange', handleVisibilityChange)
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange)
  }, [])
  return isVisible
}

export default function OverallStatus({
  state,
  maintenances,
  monitors,
}: {
  state: { overallUp: number; overallDown: number; lastUpdate: number }
  maintenances: MaintenanceConfig[]
  monitors: MonitorTarget[]
}) {
  const { t } = useTranslation('common')

  let statusString = ''
  let tone: 'none' | 'ok' | 'warn' | 'bad' = 'bad'
  let icon = <IconAlertCircle style={{ width: '1em', height: '1em' }} />
  if (state.overallUp === 0 && state.overallDown === 0) {
    statusString = t('No data yet')
    tone = 'none'
  } else if (state.overallUp === 0) {
    statusString = t('All systems not operational')
    tone = 'bad'
  } else if (state.overallDown === 0) {
    statusString = t('All systems operational')
    tone = 'ok'
    icon = <IconCircleCheck style={{ width: '1em', height: '1em' }} />
  } else {
    statusString = t('Some systems not operational', {
      down: state.overallDown,
      total: state.overallUp + state.overallDown,
    })
    tone = 'warn'
  }

  const [openTime] = useState(Math.round(Date.now() / 1000))
  const [currentTime, setCurrentTime] = useState(Math.round(Date.now() / 1000))
  const isWindowVisible = useWindowVisibility()
  const [expandUpcoming, setExpandUpcoming] = useState(false)

  useEffect(() => {
    const interval = setInterval(() => {
      if (!isWindowVisible) return
      if (currentTime - state.lastUpdate > 300 && currentTime - openTime > 30) {
        window.location.reload()
      }
      setCurrentTime(Math.round(Date.now() / 1000))
    }, 1000)
    return () => clearInterval(interval)
  })

  const now = new Date()

  const activeMaintenances: (Omit<MaintenanceConfig, 'monitors'> & {
    monitors?: MonitorTarget[]
  })[] = maintenances
    .filter((m) => now >= new Date(m.start) && (!m.end || now <= new Date(m.end)))
    .map((maintenance) => ({
      ...maintenance,
      monitors: maintenance.monitors?.map(
        (monitorId) => monitors.find((mon) => monitorId === mon.id)!
      ),
    }))

  const upcomingMaintenances: (Omit<MaintenanceConfig, 'monitors'> & {
    monitors?: (MonitorTarget | undefined)[]
  })[] = maintenances
    .filter((m) => now < new Date(m.start))
    .map((maintenance) => ({
      ...maintenance,
      monitors: maintenance.monitors?.map(
        (monitorId) => monitors.find((mon) => monitorId === mon.id)!
      ),
    }))

  const total = state.overallUp + state.overallDown

  return (
    <section className="sk-hero sk-shell">
      <div className="sk-hero-scene" aria-hidden="true" />

      <div className="sk-hero-top">
        <ul className="sk-hud">
          <li>
            <b>{total}</b>
            <span>{t('Monitors')}</span>
          </li>
          <li>
            <b>{state.overallUp}</b>
            <span>{t('Up')}</span>
          </li>
          <li>
            <b>{state.overallDown}</b>
            <span>{t('Down')}</span>
          </li>
        </ul>
      </div>

      <div className="sk-hero-body">
        <p className="sk-eyebrow">{pageConfig.title}</p>
        <h1 className="sk-hero-title" data-state={tone}>
          <span
            style={{
              display: 'inline-flex',
              verticalAlign: '-0.1em',
              marginRight: '0.45rem',
            }}
          >
            {icon}
          </span>
          {statusString}
        </h1>
        <p className="sk-hero-sub">
          {t('Last updated on', {
            date: new Date(state.lastUpdate * 1000).toLocaleString(),
            seconds: currentTime - state.lastUpdate,
          })}
          {upcomingMaintenances.length > 0 && (
            <>
              {' · '}
              {t('upcoming maintenance', { count: upcomingMaintenances.length })}{' '}
              <span className="sk-hero-link" onClick={() => setExpandUpcoming(!expandUpcoming)}>
                {expandUpcoming ? t('Hide') : t('Show')}
              </span>
            </>
          )}
        </p>
      </div>

      {upcomingMaintenances.length > 0 && expandUpcoming && (
        <div className="sk-list" style={{ position: 'relative', zIndex: 2 }}>
          {upcomingMaintenances.map((maintenance, idx) => (
            <MaintenanceAlert key={`upcoming-${idx}`} maintenance={maintenance} upcoming />
          ))}
        </div>
      )}

      {activeMaintenances.length > 0 && (
        <div className="sk-list sk-section" style={{ position: 'relative', zIndex: 2 }}>
          {activeMaintenances.map((maintenance, idx) => (
            <MaintenanceAlert key={`active-${idx}`} maintenance={maintenance} />
          ))}
        </div>
      )}
    </section>
  )
}
