import type { Product } from '../../types'
import './ProductCard.scss'

type ProductCardProps = {
  product: Product
}

export const ProductCard = ({ product }: ProductCardProps) => {
  const nameWords = product.name.split(' ')
  const displayName = nameWords.length > 6 ? `${nameWords.slice(0, 6).join(' ')}...` : product.name

  return (
    <article className="product-card">
      <div className="product-card__image">
        <img src={product.image} alt={product.name} />
      </div>
      <div className="product-card__body">
        <div className={`product-card__price ${product.onSale ? 'is-sale' : ''}`}>
          <span>{product.price}</span>
          {product.onSale && product.discountText ? (
            <span className="product-card__discount">{product.discountText}</span>
          ) : null}
        </div>
        <div className="product-card__meta">
          {product.onSale && product.regularPrice ? (
            <span>{product.regularPrice}</span>
          ) : (
            <span>{product.promoText}</span>
          )}
        </div>
        <div className="product-card__name" title={product.name}>
          {displayName}
        </div>
      </div>
    </article>
  )
}
