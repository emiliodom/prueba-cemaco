import './Logo.scss'

type LogoProps = {
  brand: {
    name: string
  }
  imageSrc?: string
  imageAlt?: string
  tone?: 'cemaco' | 'jugueton'
}

export const Logo = ({ brand, imageSrc, imageAlt, tone = 'cemaco' }: LogoProps) => {
  return (
    <div className={`brand-logo brand-logo--${tone}`} aria-label={brand.name}>
      {imageSrc ? (
        <img className="brand-logo__image" src={imageSrc} alt={imageAlt ?? brand.name} />
      ) : (
        <>
          <span className="brand-logo__mark">●</span>
          <span>{brand.name}</span>
        </>
      )}
    </div>
  )
}
