import { MonitorState, MonitorTarget } from '@/types/config'
import MonitorDetail from './MonitorDetail'
import { pageConfig } from '@/uptime.config'
import { useTranslation } from 'react-i18next'

function countDownCount(state: MonitorState, ids: string[]) {
  let downCount = 0
  for (let id of ids) {
    if (state.incident[id] === undefined || state.incident[id].length === 0) {
      continue
    }

    if (state.incident[id].slice(-1)[0].end === null) {
      downCount++
    }
  }
  return downCount
}

export default function MonitorList({
  monitors,
  state,
}: {
  monitors: MonitorTarget[]
  state: MonitorState
}) {
  const { t } = useTranslation('common')
  const group = pageConfig.group ?? {}
  const groupedMonitor = Object.keys(group).length > 0
  const allIds = monitors.map((monitor) => monitor.id)
  const upCount = allIds.length - countDownCount(state, allIds)

  const renderCards = (list: MonitorTarget[]) => (
    <div className="sk-list">
      {list.map((monitor) => (
        <MonitorDetail key={monitor.id} monitor={monitor} state={state} />
      ))}
    </div>
  )

  return (
    <section className="sk-section sk-shell">
      <div className="sk-section-head">
        <h2 className="sk-section-title">{t('Monitors')}</h2>
        <span className="sk-section-count">
          {upCount} / {allIds.length} {t('Up')}
        </span>
      </div>

      {groupedMonitor ? (
        Object.keys(group).map((groupName) => {
          const ids = group[groupName]
          const groupMonitors = monitors
            .filter((monitor) => ids.includes(monitor.id))
            .sort((a, b) => ids.indexOf(a.id) - ids.indexOf(b.id))
          const groupUp = ids.length - countDownCount(state, ids)

          return (
            <div key={groupName} style={{ marginBottom: '1.2rem' }}>
              <div className="sk-section-head">
                <h3 className="sk-section-title">{groupName}</h3>
                <span className="sk-section-count">
                  {groupUp} / {ids.length} {t('Operational')}
                </span>
              </div>
              {renderCards(groupMonitors)}
            </div>
          )
        })
      ) : (
        renderCards(monitors)
      )}
    </section>
  )
}
