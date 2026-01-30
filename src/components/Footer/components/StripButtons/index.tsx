import { Button } from '../../../ui/Button'
import tiendasIcon from '../../../../assets/TiendasFooterNew.png'
import correoIcon from '../../../../assets/Correo-tusamigos-cemaco-comFooterNew.png'
import whatsappIcon from '../../../../assets/WhatsAppFooterNew.png'
import servicioIcon from '../../../../assets/ServicioFooterNew.png'
import chatIcon from '../../../../assets/FooterIconoChat.png'
import './StripButtons.scss'

const buttons = [
  { id: 'b1', text: 'Tiendas', image: tiendasIcon },
  { id: 'b2', text: 'tusamigos@cemaco.com', image: correoIcon },
  { id: 'b3', text: 'Compra por WhatsApp', image: whatsappIcon },
  { id: 'b4', text: '(502) 2499-9990', image: servicioIcon },
  { id: 'b5', text: 'Chat en línea', image: chatIcon }
]

export const StripButtons = () => {
  return (
    <section className="strip-buttons">
      <div className="strip-buttons__inner">
        {buttons.map((button) => (
          <Button
            key={button.id}
            label={button.text}
            imageSrc={button.image}
            imageAlt=""
            variant="iconText"
            className="strip-button"
            controlClassName="strip-button__control"
          />
        ))}
      </div>
    </section>
  )
}
