import productImage from '../../assets/product_images/product.png'
import type { Product } from './types'

export const products: Product[] = [
  {
    id: 'p1',
    name: 'Desinfectante en spray 12.5 oz - Lysol',
    image: productImage,
    price: 'Q 72 35',
    onSale: true,
    discountText: '(20%)',
    regularPrice: 'Reg: Q 74.99'
  },
  {
    id: 'p2',
    name: 'Desinfectante en spray 12.5 oz - Lysol',
    image: productImage,
    price: 'Q 59 99',
    onSale: false,
    promoText: 'Lleva 2 por Q. 59 99 c/u'
  },
  {
    id: 'p3',
    name: 'Desinfectante en spray 12.5 oz - Lysol',
    image: productImage,
    price: 'Q 72 35',
    onSale: true,
    discountText: '(20%)',
    regularPrice: 'Reg: Q 74.99'
  },
  {
    id: 'p4',
    name: 'Desinfectante en spray 12.5 oz - Lysol',
    image: productImage,
    price: 'Q 59 99',
    onSale: false,
    promoText: 'Lleva 2 por Q. 59 99 c/u'
  },
  {
    id: 'p5',
    name: 'Desinfectante en spray 12.5 oz - Lysol',
    image: productImage,
    price: 'Q 72 35',
    onSale: true,
    discountText: '(20%)',
    regularPrice: 'Reg: Q 74.99'
  },
  {
    id: 'p6',
    name: 'Desinfectante en spray 12.5 oz - Lysol',
    image: productImage,
    price: 'Q 59 99',
    onSale: false,
    promoText: 'Lleva 2 por Q. 59 99 c/u'
  }
]
