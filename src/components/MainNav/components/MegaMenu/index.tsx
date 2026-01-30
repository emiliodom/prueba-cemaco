import { useEffect, useRef, useState } from 'react'
import { FiChevronDown } from 'react-icons/fi'
import type { MegaMenuCategory } from '../../../../data/mainNavConfig'
import menuIcon from '../../../../assets/menu.svg'
import './MegaMenu.scss'

type MegaMenuProps = {
  label: string
  categories: MegaMenuCategory[]
  variant?: 'default' | 'hamburger'
}

export const MegaMenu = ({ label, categories, variant = 'default' }: MegaMenuProps) => {
  const isHamburger = variant === 'hamburger'
  const [isOpen, setIsOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const handleOutside = (event: MouseEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    const handleGlobalClose = (event: Event) => {
      const customEvent = event as CustomEvent<{ source: string }>
      if (customEvent.detail?.source !== 'mega-menu') {
        setIsOpen(false)
      }
    }

    document.addEventListener('mousedown', handleOutside)
    window.addEventListener('mainnav:close-menus', handleGlobalClose)

    return () => {
      document.removeEventListener('mousedown', handleOutside)
      window.removeEventListener('mainnav:close-menus', handleGlobalClose)
    }
  }, [])

  return (
    <div
      ref={containerRef}
      className={`mega-menu ${isHamburger ? 'mega-menu--hamburger' : ''} ${
        isOpen ? 'mega-menu--open' : ''
      }`}
    >
      <button
        type="button"
        className={`mega-menu__button ${
          isHamburger ? 'mega-menu__button--hamburger' : 'mega-menu__button--default'
        }`}
        aria-label={label}
        onClick={() => {
          const next = !isOpen
          if (next) {
            window.dispatchEvent(new CustomEvent('mainnav:close-menus', { detail: { source: 'mega-menu' } }))
          }
          setIsOpen(next)
        }}
      >
        {isHamburger ? (
          <img className="mega-menu__icon" src={menuIcon} alt="" aria-hidden />
        ) : (
          label
        )}
        {isHamburger ? null : <FiChevronDown />}
      </button>
      <div className="mega-menu__dropdown">
        {categories.map((category) => (
          <div key={category.title} className="mega-menu__column">
            <span className="mega-menu__title">{category.title}</span>
            {category.links.map((link) => (
              <span key={link} className="mega-menu__link">
                {link}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
