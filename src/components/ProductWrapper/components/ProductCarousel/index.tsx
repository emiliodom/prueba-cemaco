import { useCallback, useEffect, useState } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import type { Product } from '../../types'
import { ProductCard } from '../ProductCard'
import './ProductCarousel.scss'

type ProductCarouselProps = {
  products: Product[]
}

export const ProductCarousel = ({ products }: ProductCarouselProps) => {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: 'start', dragFree: true })
  const [canScrollPrev, setCanScrollPrev] = useState(false)
  const [canScrollNext, setCanScrollNext] = useState(false)

  const onSelect = useCallback(() => {
    if (!emblaApi) return
    setCanScrollPrev(emblaApi.canScrollPrev())
    setCanScrollNext(emblaApi.canScrollNext())
  }, [emblaApi])

  useEffect(() => {
    if (!emblaApi) return
    onSelect()
    emblaApi.on('select', onSelect)
    emblaApi.on('reInit', onSelect)
  }, [emblaApi, onSelect])

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi])
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi])

  return (
    <div className="product-wrapper__carousel">
      <button
        type="button"
        className="product-wrapper__nav product-wrapper__nav--prev"
        onClick={scrollPrev}
        disabled={!canScrollPrev}
        aria-label="Anterior"
      >
        ‹
      </button>
      <div className="embla" ref={emblaRef}>
        <div className="embla__container">
          {products.map((product) => (
            <div className="embla__slide" key={product.id}>
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
      <button
        type="button"
        className="product-wrapper__nav product-wrapper__nav--next"
        onClick={scrollNext}
        disabled={!canScrollNext}
        aria-label="Siguiente"
      >
        ›
      </button>
    </div>
  )
}
