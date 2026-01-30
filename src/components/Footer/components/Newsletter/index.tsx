import './Newsletter.scss'

export const Newsletter = () => {
  return (
    <section className="footer-newsletter">
      <div className="footer-newsletter__inner">
        <div className="footer-newsletter__header">
          <h3 className="footer-newsletter__title">Suscríbete</h3>
          <span className="footer-newsletter__eyebrow">Recibe ofertas, beneficios y noticias</span>
        </div>
        <form className="footer-newsletter__form">
          <input type="email" placeholder="Correo electrónico" className="footer-newsletter__input" />
          <button type="submit" className="footer-newsletter__button">
            SUSCRIBIRME
          </button>
        </form>
      </div>
    </section>
  )
}
