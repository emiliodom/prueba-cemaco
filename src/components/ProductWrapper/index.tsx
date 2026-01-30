import './ProductWrapper.scss'
import { products } from './data'
import { HeroBanner } from './components/HeroBanner'
import { ProductCarousel } from './components/ProductCarousel'

type ProductWrapperProps = {
  heroImageSrc: string
  heroAlt?: string
  backgroundColor?: string
}

export const ProductWrapper = ({
  heroImageSrc,
  heroAlt = 'Explora este ambiente',
  backgroundColor = '#C02026'
}: ProductWrapperProps) => {
  return (
    <section className="product-wrapper">
      <HeroBanner imageSrc={heroImageSrc} alt={heroAlt} />
      <div className="product-wrapper__row" style={{ background: backgroundColor }}>
        <div className="product-wrapper__copy">
          <span className="product-wrapper__eyebrow">
            Explora <span className="product-wrapper__eyebrow-strong">este ambiente</span>
          </span>
          <button type="button" className="product-wrapper__link">
            <span className="product-wrapper__link-underline">V</span>er todo
          </button>
        </div>
        <ProductCarousel products={products} />
      </div>
    </section>
  )
}
