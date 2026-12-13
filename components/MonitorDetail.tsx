import { Tooltip } from '@mantine/core'
import { MonitorState, MonitorTarget } from '@/types/config'
import { IconAlertCircle, IconAlertTriangle, IconCircleCheck } from '@tabler/icons-react'
import DetailChart from './DetailChart'
import DetailBar from './DetailBar'
import { getColor } from '@/util/color'
import { unitColor } from '@/util/unit'
import { maintenances } from '@/uptime.config'
import { useTranslation } from 'react-i18next'

type Tone = 'ok' | 'warn' | 'bad'

const iconStyle: React.CSSProperties = { width: '1.1em', height: '1.1em', flex: 'none' }

export default function MonitorDetail({
  monitor,
  state,
}: {
  monitor: MonitorTarget
  state: MonitorState
}) {
  const { t } = useTranslation('common')
  const unit = unitColor(monitor.id)

  const nameElement = (
    <span className="sk-monitor-name" style={{ color: 'inherit' }}>
      <span className="sk-dot" aria-hidden="true" />
      <span>{monitor.name}</span>
    </span>
  )

  if (!state.latency[monitor.id]) {
    return (
      <article className="sk-monitor" style={{ '--sk-unit': unit } as React.CSSProperties}>
        <div className="sk-monitor-head">
          {nameElement}
          <span className="sk-pill">{t('No data available')}</span>
        </div>
      </article>
    )
  }

  const isDown = state.incident[monitor.id].slice(-1)[0].end === null

  // Hide real status icon if monitor is in maintenance
  const now = new Date()
  const hasMaintenance = maintenances
    .filter((m) => now >= new Date(m.start) && (!m.end || now <= new Date(m.end)))
    .find((maintenance) => maintenance.monitors?.includes(monitor.id))

  const tone: Tone = hasMaintenance ? 'warn' : isDown ? 'bad' : 'ok'
  const statusIcon = hasMaintenance ? (
    <IconAlertTriangle style={{ ...iconStyle, color: 'var(--sk-warn-ink)' }} />
  ) : isDown ? (
    <IconAlertCircle style={{ ...iconStyle, color: 'var(--sk-bad-ink)' }} />
  ) : (
    <IconCircleCheck style={{ ...iconStyle, color: 'var(--sk-ok-ink)' }} />
  )

  let totalTime = Date.now() / 1000 - state.incident[monitor.id][0].start[0]
  let downTime = 0
  for (let incident of state.incident[monitor.id]) {
    downTime += (incident.end ?? Date.now() / 1000) - incident.start[0]
  }

  const uptimePercent = (((totalTime - downTime) / totalTime) * 100).toPrecision(4)

  const linkedName = monitor.statusPageLink ? (
    <a href={monitor.statusPageLink} target="_blank" rel="noreferrer" style={{ color: 'inherit' }}>
      {nameElement}
    </a>
  ) : (
    nameElement
  )

  return (
    <article className="sk-monitor" style={{ '--sk-unit': unit } as React.CSSProperties}>
      <div className="sk-monitor-head">
        {monitor.tooltip ? (
          <Tooltip label={monitor.tooltip} withArrow>
            {linkedName}
          </Tooltip>
        ) : (
          linkedName
        )}

        <span
          className="sk-pill"
          data-tone={tone}
          title={t('Overall', { percent: uptimePercent })}
        >
          {statusIcon}
          {uptimePercent}%
        </span>
      </div>

      <DetailBar monitor={monitor} state={state} />
      {!monitor.hideLatencyChart && <DetailChart monitor={monitor} state={state} />}
    </article>
  )
}
