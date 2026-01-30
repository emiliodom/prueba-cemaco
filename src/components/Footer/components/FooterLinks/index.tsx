import './FooterLinks.scss'

const columns = [
  {
    id: 'col-1',
    title: 'Servicios',
    links: [
      'Instalaciones',
      'Blog',
      'Tiendas',
      'Privilegio',
      'Servicio a empresas',
      'Bodas',
      'Actividades'
    ]
  },
  {
    id: 'col-2',
    title: 'Nuestros valores',
    links: ['Sostenibilidad', 'Garantía total', 'Sistema B']
  },
  {
    id: 'col-3',
    title: 'Venta en línea',
    links: ['Retirar en tienda', 'Métodos de pago', 'Preguntas frecuentes', 'Instalar CEMACO.com']
  },
  {
    id: 'col-4',
    title: 'Grupo Cemaco',
    links: ['Únete a nuestro equipo', 'Sobre nosotros', 'Deseas ser proveedor', 'Juguetón', 'Bebé Juguetón']
  }
]

export const FooterLinks = () => {
  return (
    <div className="footer-links">
      <div className="footer-links__desktop">
        {columns.map((column) => (
          <div className="footer-links__column" key={column.id}>
            <h3 className="footer-links__title">{column.title}</h3>
            <ul className="footer-links__list">
              {column.links.map((link) => (
                <li key={link}>
                  <a href="#" className="footer-links__link">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="footer-links__mobile">
        {columns.map((column) => (
          <details className="footer-links__item" key={column.id}>
            <summary className="footer-links__summary">
              <span className="footer-links__title">{column.title}</span>
            </summary>
            <div className="footer-links__content">
              <ul className="footer-links__list">
                {column.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="footer-links__link">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </details>
        ))}
      </div>
    </div>
  )
}
