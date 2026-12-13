import { IconInfoCircle } from '@tabler/icons-react'
import { useTranslation } from 'react-i18next'

export default function NoIncidentsAlert({ style }: { style?: React.CSSProperties }) {
  const { t } = useTranslation('common')
  return (
    <div className="sk-note" data-tone="info" style={{ margin: '16px auto 0 auto', ...style }}>
      <span className="sk-note-icon">
        <IconInfoCircle style={{ width: '1.1rem', height: '1.1rem' }} />
      </span>
      <div className="sk-note-body">
        <div className="sk-note-title">{t('No incidents in this month')}</div>
        <div>{t('There are no incidents for this month')}</div>
      </div>
    </div>
  )
}
