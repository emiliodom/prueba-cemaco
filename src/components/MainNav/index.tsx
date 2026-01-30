import { useCallback, useEffect, useMemo, useState } from 'react'
import type { MainNavConfig } from '../../data/mainNavConfig'
import { CartButton } from './components/CartButton'
import { Logo } from './components/Logo'
import { MegaMenu } from './components/MegaMenu'
import { SearchBox } from './components/SearchBox'
import { TabbedNav } from './components/TabbedNav'
import { UtilityBadge } from './components/UtilityBadge'
import { UserMenu } from './components/UserMenu'
import { brandLogos } from '../../assets/brands'
import './MainNav.scss'

type MainNavProps = {
  config: MainNavConfig
}

export const MainNav = ({ config }: MainNavProps) => {
  const [activeTabId, setActiveTabId] = useState(() => {
    if (typeof window === 'undefined') {
      return config.tabs[0]?.id ?? ''
    }
    const storedTab = window.localStorage.getItem('mainNav.activeTab')
    if (storedTab && config.tabs.some((tab) => tab.id === storedTab)) {
      return storedTab
    }
    return config.tabs[0]?.id ?? ''
  })

  useEffect(() => {
    const storedTab = window.localStorage.getItem('mainNav.activeTab')
    if (storedTab && config.tabs.some((tab) => tab.id === storedTab)) {
      setActiveTabId(storedTab)
    }
  }, [config.tabs])

  useEffect(() => {
    if (activeTabId) {
      window.localStorage.setItem('mainNav.activeTab', activeTabId)
    }
  }, [activeTabId])

  const handleTabChange = useCallback(
    (nextId: string) => {
      if (nextId !== activeTabId) {
        setActiveTabId(nextId)
      }
    },
    [activeTabId]
  )

  const fallbackContent = useMemo(
    () => ({
      brand: config.brand,
      topLinks: config.topLinks,
      search: config.search,
      megaMenu: config.megaMenu,
      secondRowLinks: config.secondRowLinks,
      utilities: config.utilities,
      marquee: config.marquee
    }),
    [
      config.brand,
      config.topLinks,
      config.search,
      config.megaMenu,
      config.secondRowLinks,
      config.utilities,
      config.marquee
    ]
  )

  const activeContent = config.tabContent?.[activeTabId] ?? fallbackContent
  const themeKey: 'cemaco' | 'jugueton' =
    activeTabId === 'jugueton' ? 'jugueton' : 'cemaco'
  const brandLogo = brandLogos[themeKey]
  const marqueeItems = activeContent.marquee

  return (
    <header className={`main-nav main-nav--${themeKey}`}>
      <div className="main-nav__tabs-row">
        <TabbedNav
          tabs={config.tabs}
          activeTabId={activeTabId}
          onTabChange={handleTabChange}
        />
        <nav className={`main-nav__top-links main-nav__top-links--${themeKey}`}>
          {activeContent.topLinks.slice(0, 4).map((link) => (
            <a key={link.label} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
      </div>
      <div className="main-nav__panel">
        <div className="main-nav__content">
          <div className="main-nav__desktop">
            <div className="main-nav__top-row">
              <Logo
                brand={activeContent.brand}
                imageSrc={brandLogo.src}
                imageAlt={brandLogo.alt}
                tone={themeKey}
              />
              <div className="main-nav__search-area">
                <SearchBox
                  placeholder={activeContent.search.placeholder}
                  suggestions={activeContent.search.suggestions}
                />
              </div>
              <div className="main-nav__user-cart">
                <UserMenu
                  label={config.userMenu.label}
                  items={config.userMenu.items}
                  tone={themeKey}
                />
                <CartButton
                  label={config.cart.label}
                  count={config.cart.count}
                  tone={themeKey}
                />
              </div>
            </div>
            <div className="main-nav__second-row">
              <div className="main-nav__menu-links">
                <MegaMenu
                  label={activeContent.megaMenu.label}
                  categories={activeContent.megaMenu.categories}
                />
                <div className="main-nav__secondary-links">
                  {activeContent.secondRowLinks.map((link) => (
                    <a key={link.label} href={link.href}>
                      {link.label}
                    </a>
                  ))}
                </div>
              </div>
              <div className="main-nav__utilities">
                {activeContent.utilities.map((utility) => (
                  <UtilityBadge
                    key={utility.label}
                    type={utility.type}
                    label={utility.label}
                    tone={themeKey}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="main-nav__mobile">
            <TabbedNav
              tabs={config.tabs}
              activeTabId={activeTabId}
              onTabChange={handleTabChange}
            />
            <div className="main-nav__mobile-row">
              <MegaMenu
                label={activeContent.megaMenu.label}
                categories={activeContent.megaMenu.categories}
                variant="hamburger"
              />
              <Logo
                brand={activeContent.brand}
                imageSrc={brandLogo.src}
                imageAlt={brandLogo.alt}
                tone={themeKey}
              />
              <div className="main-nav__mobile-actions">
                <UserMenu
                  label={config.userMenu.label}
                  items={config.userMenu.items}
                  tone={themeKey}
                />
                <CartButton
                  label={config.cart.label}
                  count={config.cart.count}
                  tone={themeKey}
                />
              </div>
            </div>
            <div className="main-nav__mobile-search">
              <SearchBox
                placeholder={activeContent.search.placeholder}
                suggestions={activeContent.search.suggestions}
              />
            </div>
          </div>
        </div>
      </div>
      <div className="main-nav__scroll-links">
        <div className="main-nav__scroll-track">
          {marqueeItems.map((link) => (
            <a key={link.label} href={link.href}>
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </header>
  )
}
