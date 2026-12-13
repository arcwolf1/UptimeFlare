import { Image } from '@mantine/core'
import { pageConfig } from '@/uptime.config'
import { PageConfigLink } from '@/types/config'
import { useTranslation } from 'react-i18next'

export default function Header() {
  const { t } = useTranslation('common')
  const linkToElement = (link: PageConfigLink, i: number) => {
    return (
      <a
        key={i}
        href={link.link}
        target={link.link.startsWith('/') ? undefined : '_blank'}
        className="sk-nav-link"
        data-active={link.highlight}
      >
        {link.label}
      </a>
    )
  }

  const links = [{ label: t('Incidents'), link: '/incidents' }, ...(pageConfig.links || [])]

  return (
    <header className="sk-header sk-shell">
      <div className="sk-header-inner">
        <a
          className="sk-brand"
          href={location.pathname == '/' ? undefined : '/'}
          aria-label={pageConfig.title}
        >
          <Image
            src={pageConfig.logo ?? '/logo.svg'}
            h={26}
            w="auto"
            fit="contain"
            alt={pageConfig.title}
          />
        </a>

        <nav className="sk-nav">{links?.map(linkToElement)}</nav>
      </div>
    </header>
  )
}
