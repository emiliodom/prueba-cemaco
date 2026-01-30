import entregaIcon from '../../../../assets/entrega.svg'
import tiendaIcon from '../../../../assets/tienda.svg'
import './UtilityBadge.scss'

type UtilityBadgeProps = {
  type: 'truck' | 'store'
  label: string
  tone?: 'cemaco' | 'jugueton'
}

export const UtilityBadge = ({ type, label, tone = 'cemaco' }: UtilityBadgeProps) => {
  const iconSrc = type === 'truck' ? entregaIcon : tiendaIcon
  const iconAlt = type === 'truck' ? 'Entrega' : 'Tienda'

  return (
    <div className={`utility-badge utility-badge--${tone}`}>
      <img className="utility-badge__icon" src={iconSrc} alt={iconAlt} />
      <span className="utility-badge__label">{label}</span>
    </div>
  )
}
