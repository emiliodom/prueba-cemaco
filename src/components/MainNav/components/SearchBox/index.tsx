import { useState } from 'react'
import searchIcon from '../../../../assets/search.svg'
import './SearchBox.scss'

type SearchBoxProps = {
  placeholder: string
  suggestions: string[]
}

export const SearchBox = ({ placeholder, suggestions }: SearchBoxProps) => {
  const [isOpen, setIsOpen] = useState(false)

  const handleBlur = () => {
    window.setTimeout(() => setIsOpen(false), 150)
  }

  return (
    <div className="search-box" onBlur={handleBlur}>
      <img className="search-box__icon" src={searchIcon} alt="" aria-hidden />
      <input
        className="search-box__input"
        placeholder={placeholder}
        onFocus={() => setIsOpen(true)}
      />
      {isOpen && suggestions.length > 0 ? (
        <div className="search-box__suggestions">
          {suggestions.map((suggestion) => (
            <span key={suggestion} className="search-box__suggestion">
              {suggestion}
            </span>
          ))}
        </div>
      ) : null}
    </div>
  )
}
