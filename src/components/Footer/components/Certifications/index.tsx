import { useState } from 'react'
import { FaStar } from 'react-icons/fa'
import sealImage from '../../../../assets/seal.png'
import certifiedImage from '../../../../assets/empresaCertificadaNew.png'
import './Certifications.scss'

export const Certifications = () => {
  const [showPopup, setShowPopup] = useState(false)

  return (
    <aside className="footer-certifications">
      <div className="footer-certifications__grid">
        <div className="footer-certifications__image">
          <img className="footer-certifications__image-asset" src={certifiedImage} alt="Empresa certificada" />
        </div>
        <div className="footer-certifications__content">
          <h3 className="footer-certifications__title">Somos una empresa B</h3>
          <p className="footer-certifications__description">Estamos orgullosos de ser reconocidos por los más altos estándares de sostenibilidad social y ambiental.</p>
          <button type="button" className="footer-certifications__link">
            Conoce más
          </button>
        </div>
        <div className="footer-certifications__seal">
          <button
            type="button"
            className="footer-certifications__seal-button"
            onClick={() => setShowPopup((prev) => !prev)}
            style={{ backgroundImage: `url(${sealImage})` }}
          >
            <span className="footer-certifications__seal-count">566K</span>
            <span className="footer-certifications__seal-stars" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, index) => (
                <FaStar key={index} />
              ))}
            </span>
            <span className="footer-certifications__seal-text">Opiniones <br />certificadas</span>
          </button>
          {showPopup ? (
            <div className="footer-certifications__popup" role="dialog" aria-live="polite">
              Popup de reviews
            </div>
          ) : null}
        </div>
      </div>
    </aside>
  )
}
