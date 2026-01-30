import type { NavTab } from '../../../../data/mainNavConfig'
import cemacoLogo from '../../../../assets/cemaco.svg'
import cemacoLogoAzul from '../../../../assets/cemaco-logo-azul.svg'
import juguetonLogo from '../../../../assets/jugueton.svg'
import { Button } from '../../../ui/Button'
import './TabbedNav.scss'

type TabbedNavProps = {
  tabs: NavTab[]
  activeTabId: string
  onTabChange: (id: string) => void
}

type TabButtonProps = {
  tab: NavTab
  isActive: boolean
  useAzulLogo: boolean
  onClick: () => void
}

const TabButton = ({ tab, isActive, useAzulLogo, onClick }: TabButtonProps) => {
  const isCemaco = tab.id === 'cemaco'
  const imageSrc = tab.id === 'jugueton' ? juguetonLogo : useAzulLogo ? cemacoLogoAzul : cemacoLogo
  const imageAlt = tab.label
  const brandClass = isCemaco ? 'tabbed-nav__button--cemaco' : 'tabbed-nav__button--jugueton'
  const activeClass = isActive ? 'tabbed-nav__button--active' : ''

  return (
    <Button
      variant="icon"
      imageSrc={imageSrc}
      imageAlt={imageAlt}
      ariaLabel={tab.label}
      onClick={onClick}
      className="tabbed-nav__item"
      controlClassName={`tabbed-nav__button ${brandClass} ${activeClass}`}
    />
  )
}

export const TabbedNav = ({ tabs, activeTabId, onTabChange }: TabbedNavProps) => {
  const useAzulLogo = activeTabId === 'jugueton'

  return (
    <div className="tabbed-nav">
      {tabs.map((tab) => (
        <TabButton
          key={tab.id}
          tab={tab}
          onClick={() => onTabChange(tab.id)}
          isActive={tab.id === activeTabId}
          useAzulLogo={useAzulLogo}
        />
      ))}
    </div>
  )
}
