import { IconAlertTriangle } from '@tabler/icons-react'
import { MaintenanceConfig, MonitorTarget } from '@/types/config'
import { useTranslation } from 'react-i18next'

export default function MaintenanceAlert({
  maintenance,
  upcoming = false,
}: {
  maintenance: Omit<MaintenanceConfig, 'monitors'> & { monitors?: (MonitorTarget | undefined)[] }
  style?: React.CSSProperties
  upcoming?: boolean
}) {
  const { t } = useTranslation('common')

  return (
    <div className="sk-note" data-tone={upcoming ? 'info' : 'warn'}>
      <span className="sk-note-icon">
        <IconAlertTriangle style={{ width: '1.1rem', height: '1.1rem' }} />
      </span>

      <div className="sk-note-body">
        <div className="sk-note-title">
          {(upcoming ? t('Upcoming') : '') + (maintenance.title || t('Scheduled Maintenance'))}
          <span className="sk-note-meta">
            {upcoming ? t('Scheduled for') : t('From')}{' '}
            {new Date(maintenance.start).toLocaleString()}
            {maintenance.end
              ? ` — ${new Date(maintenance.end).toLocaleString()}`
              : ` — ${t('Until further notice')}`}
          </span>
        </div>

        {maintenance.body && <div style={{ whiteSpace: 'pre-line' }}>{maintenance.body}</div>}

        {maintenance.monitors && maintenance.monitors.length > 0 && (
          <div>
            <span className="sk-note-meta">{t('Affected components')}</span>
            <ul>
              {maintenance.monitors.map((comp, compIdx) => (
                <li key={compIdx}>{comp?.name ?? t('MONITOR ID NOT FOUND')}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  )
}
