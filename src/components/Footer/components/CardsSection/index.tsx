import card1 from '../../../../assets/card-1.png'
import card2 from '../../../../assets/card-2.png'
import card3 from '../../../../assets/card-3.png'
import card4 from '../../../../assets/card-4.png'
import './CardsSection.scss'

const cards = [
  { id: 'c1', text: 'Compras seguras', image: card1 },
  { id: 'c2', text: 'Entregas a todo el pais', image: card2 },
  { id: 'c3', text: 'Envío gratis en compras arriba de Q250', image: card3 },
  { id: 'c4', text: 'Garantía total', image: card4 }
]

export const CardsSection = () => {
  return (
    <section className="footer-cards">
      <div className="footer-cards__header">
        <h2 className="footer-cards__title">Tu felicidad, garantizada</h2>
        <span className="footer-cards__eyebrow">Si no estás 100% satisfecho con tu compra, contáctanos y lo resolveremos</span>
      </div>
      <div className="footer-cards__grid">
        {cards.map((card) => (
          <div className="footer-cards__card" key={card.id}>
            <img className="footer-cards__icon" src={card.image} alt="" aria-hidden />
            <span className="footer-cards__text">{card.text}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
