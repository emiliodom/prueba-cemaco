import './HeroBanner.scss'

type HeroBannerProps = {
  imageSrc: string
  alt: string
}

export const HeroBanner = ({ imageSrc, alt }: HeroBannerProps) => {
  return (
    <div className="product-wrapper__hero">
      <img src={imageSrc} alt={alt} />
      <span className="product-wrapper__hero-overlay" aria-hidden="true" />
    </div>
  )
}
