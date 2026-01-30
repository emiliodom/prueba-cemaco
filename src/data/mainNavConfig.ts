export type NavTab = {
  id: string
  label: string
  activeColor: string
  inactiveColor: string
}

export type NavLink = {
  label: string
  href: string
}

export type SearchConfig = {
  placeholder: string
  suggestions: string[]
}

export type UserMenuConfig = {
  label: string
  items: string[]
}

export type MegaMenuCategory = {
  title: string
  links: string[]
}

export type MegaMenuConfig = {
  label: string
  categories: MegaMenuCategory[]
}

export type UtilityBadgeConfig = {
  type: 'truck' | 'store'
  label: string
}

export type MainNavConfig = {
  brand: {
    name: string
  }
  tabs: NavTab[]
  topLinks: NavLink[]
  search: SearchConfig
  userMenu: UserMenuConfig
  cart: {
    label: string
    count: number
  }
  megaMenu: MegaMenuConfig
  secondRowLinks: NavLink[]
  utilities: UtilityBadgeConfig[]
  marquee: NavLink[]
  tabContent?: Record<
    string,
    {
      brand: {
        name: string
      }
      topLinks: NavLink[]
      search: SearchConfig
      megaMenu: MegaMenuConfig
      secondRowLinks: NavLink[]
      utilities: UtilityBadgeConfig[]
      marquee: NavLink[]
    }
  >
}

export const mainNavConfig: MainNavConfig = {
  brand: {
    name: 'Cemaco'
  },
  tabs: [
    {
      id: 'cemaco',
      label: 'CEMACO',
      activeColor: '#E0002B',
      inactiveColor: '#FFFFFF'
    },
    {
      id: 'jugueton',
      label: 'JUGUETON',
      activeColor: '#F97316',
      inactiveColor: '#FFFFFF'
    }
  ],
  topLinks: [
    { label: '¿Eres empresa?', href: '#' },
    { label: 'Tiendas', href: '#' },
    { label: 'Compra x chat', href: '#' },
    { label: 'Compra x Whatsapp', href: '#' }
  ],
  search: {
    placeholder: 'Buscar productos, marcas y más',
    suggestions: ['Sillones', 'Cocinas', 'Electrodomésticos', 'Regalos']
  },
  userMenu: {
    label: 'Iniciar sesión',
    items: ['Usuario', 'Contraseña', 'Servicios externos']
  },
  cart: {
    label: 'Carrito',
    count: 2
  },
  megaMenu: {
    label: 'Departamentos',
    categories: [
      {
        title: 'Hogar',
        links: ['Muebles', 'Decoración', 'Cocina', 'Baño']
      },
      {
        title: 'Tecnología',
        links: ['Computación', 'Audio', 'Video', 'Gaming']
      }
    ]
  },
  secondRowLinks: [
    { label: 'Mesa de regalos', href: '#' },
    { label: 'Revistas', href: '#' },
    { label: 'Privilegio', href: '#' }
  ],
  utilities: [
    { type: 'truck', label: 'Entrega rápida' },
    { type: 'store', label: 'Retira en tienda' }
  ],
  marquee: [
    { label: 'Envío gratis', href: '#' },
    { label: 'Ofertas', href: '#' },
    { label: 'Nuevos productos', href: '#' },
    { label: 'Club Cemaco', href: '#' },
    { label: 'Ayuda', href: '#' }
  ],
  tabContent: {
    cemaco: {
      brand: {
        name: 'Cemaco'
      },
      topLinks: [
        { label: '¿Eres empresa?', href: '#' },
        { label: 'Tiendas', href: '#' },
        { label: 'Compra x chat', href: '#' },
        { label: 'Compra x Whatsapp', href: '#' }
      ],
      search: {
        placeholder: 'Buscar productos, marcas y más',
        suggestions: ['Sillones', 'Cocinas', 'Electrodomésticos', 'Regalos']
      },
      megaMenu: {
        label: 'Departamentos',
        categories: [
          {
            title: 'Hogar',
            links: ['Muebles', 'Decoración', 'Cocina', 'Baño']
          },
          {
            title: 'Tecnología',
            links: ['Computación', 'Audio', 'Video', 'Gaming']
          }
        ]
      },
      secondRowLinks: [
        { label: 'Mesa de regalos', href: '#' },
        { label: 'Revistas', href: '#' },
        { label: 'Privilegio', href: '#' }
      ],
      utilities: [
        { type: 'truck', label: 'Entrega rápida' },
        { type: 'store', label: 'Retira en tienda' }
      ],
      marquee: [
        { label: 'Envío gratis', href: '#' },
        { label: 'Ofertas', href: '#' },
        { label: 'Nuevos productos', href: '#' },
        { label: 'Club Cemaco', href: '#' },
        { label: 'Ayuda', href: '#' }
      ]
    },
    jugueton: {
      brand: {
        name: 'Juguetón'
      },
      topLinks: [
        { label: 'Club Juguetón', href: '#' },
        { label: 'Tiendas', href: '#' },
        { label: 'Regalos', href: '#' },
        { label: 'Ayuda', href: '#' }
      ],
      search: {
        placeholder: 'Buscar juguetes y juegos',
        suggestions: ['Juegos de mesa', 'Muñecas', 'Vehículos', 'Peluches']
      },
      megaMenu: {
        label: 'Categorías',
        categories: [
          {
            title: 'Niños',
            links: ['Construcción', 'Educativos', 'Aventura', 'Peluches']
          },
          {
            title: 'Niñas',
            links: ['Muñecas', 'Arte', 'Moda', 'Cocinitas']
          }
        ]
      },
      secondRowLinks: [
        { label: 'Regalos por edad', href: '#' },
        { label: 'Novedades', href: '#' },
        { label: 'Ofertas', href: '#' }
      ],
      utilities: [
        { type: 'truck', label: 'Entrega rápida' },
        { type: 'store', label: 'Retira en tienda' }
      ],
      marquee: [
        { label: 'Juguetes nuevos', href: '#' },
        { label: 'Ofertas del día', href: '#' },
        { label: 'Club Juguetón', href: '#' },
        { label: 'Regalos', href: '#' },
        { label: 'Ayuda', href: '#' }
      ]
    }
  }
}
