import { pageConfig } from '@/uptime.config'

export default function Footer() {
  const defaultFooter =
    '<p> Open-source monitoring and status page powered by <a href="https://github.com/lyc8503/UptimeFlare" target="_blank" rel="noreferrer">Uptimeflare</a>, made with ❤ by <a href="https://github.com/lyc8503" target="_blank" rel="noreferrer">lyc8503</a>. </p>'

  return (
    <div className="sk-footer sk-shell">
      <div dangerouslySetInnerHTML={{ __html: pageConfig.customFooter ?? defaultFooter }} />
    </div>
  )
}
