import { useEffect, useRef, useState } from 'react'
import { Button } from '../../../ui/Button'
import avatarIcon from '../../../../assets/avatar.svg'
import './UserMenu.scss'

type UserMenuProps = {
  label: string
  items: string[]
  tone?: 'cemaco' | 'jugueton'
}

export const UserMenu = ({ label, items, tone = 'cemaco' }: UserMenuProps) => {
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
      if (customEvent.detail?.source !== 'user-menu') {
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
    <div ref={containerRef} className={`user-menu user-menu--${tone}`}>
      <Button
        variant="textChevron"
        imageSrc={avatarIcon}
        imageAlt=""
        label={label}
        options={items}
        ariaLabel={label}
        className="user-menu__control"
        menuOpen={isOpen}
        onClick={() => {
          const next = !isOpen
          if (next) {
            window.dispatchEvent(new CustomEvent('mainnav:close-menus', { detail: { source: 'user-menu' } }))
          }
          setIsOpen(next)
        }}
      />
    </div>
  )
}
