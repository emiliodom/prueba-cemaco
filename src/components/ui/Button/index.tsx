import type { CSSProperties, ReactNode } from 'react'
import { FiChevronDown } from 'react-icons/fi'
import './Button.scss'

type ButtonVariant = 'text' | 'icon' | 'textChevron' | 'iconText'

type ButtonSize = 'sm' | 'md'

type ButtonProps = {
  label?: string
  icon?: ReactNode
  imageSrc?: string
  imageAlt?: string
  options?: string[]
  variant?: ButtonVariant
  size?: ButtonSize
  onClick?: () => void
  ariaLabel?: string
  className?: string
  controlClassName?: string
  style?: CSSProperties
  menuOpen?: boolean
  disabled?: boolean
}

export const Button = ({
  label,
  icon,
  imageSrc,
  imageAlt = '',
  options,
  variant = 'text',
  size = 'md',
  onClick,
  ariaLabel,
  className,
  controlClassName,
  style,
  menuOpen,
  disabled = false
}: ButtonProps) => {
  const hasMenu = Boolean(options?.length)
  const isMenuOpen = menuOpen ?? false

  return (
    <div
      className={`ui-button ${hasMenu ? 'ui-button--menu' : ''} ${
        isMenuOpen ? 'ui-button--menu-open' : ''
      } ${className ?? ''}`}
    >
      <button
        type="button"
        className={`ui-button__control ui-button__control--${variant} ui-button__control--${size} ${
          controlClassName ?? ''
        }`}
        onClick={onClick}
        aria-label={ariaLabel ?? label}
        style={style}
        disabled={disabled}
      >
        {imageSrc ? (
          <img className="ui-button__image" src={imageSrc} alt={imageAlt} />
        ) : null}
        {icon ? <span className="ui-button__icon">{icon}</span> : null}
        {label ? <span className="ui-button__label">{label}</span> : null}
        {variant === 'textChevron' ? (
          <FiChevronDown className="ui-button__chevron" />
        ) : null}
      </button>
      {hasMenu ? (
        <div className="ui-button__menu" role="menu">
          {options?.map((option) => (
            <span key={option} className="ui-button__menu-item" role="menuitem">
              {option}
            </span>
          ))}
        </div>
      ) : null}
    </div>
  )
}
