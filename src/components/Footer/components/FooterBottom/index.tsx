import {
  FaTiktok,
  FaFacebookF,
  FaInstagram,
  FaXTwitter,
  FaYoutube,
  FaPinterestP
} from 'react-icons/fa6'
import './FooterBottom.scss'

const socials = [
  { id: 'TikTok', Icon: FaTiktok },
  { id: 'Facebook', Icon: FaFacebookF },
  { id: 'Instagram', Icon: FaInstagram },
  { id: 'X', Icon: FaXTwitter },
  { id: 'YouTube', Icon: FaYoutube },
  { id: 'Pinterest', Icon: FaPinterestP }
]

export const FooterBottom = () => {
  return (
    <div className="footer-bottom">
      <div className="footer-bottom__inner">
        <div className="footer-bottom__policies">
          <button type="button" className="footer-bottom__policy">
            Privacidad
          </button>
          <button type="button" className="footer-bottom__policy">
            Terminos y condiciones
          </button>
        </div>
        <div className="footer-bottom__socials">
          {socials.map(({ id, Icon }) => (
            <button type="button" className="footer-social" key={id} aria-label={id}>
              <Icon className="footer-social__icon" aria-hidden="true" />
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
