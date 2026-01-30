import cartIcon from '../../../../assets/cart.svg'
import './CartButton.scss'

type CartButtonProps = {
  label: string
  count: number
  tone?: 'cemaco' | 'jugueton'
}

export const CartButton = ({ label, count, tone = 'cemaco' }: CartButtonProps) => {
  return (
    <button type="button" className={`cart-button cart-button--${tone}`} aria-label={label}>
      <img className="cart-button__icon" src={cartIcon} alt="" aria-hidden />
      {count > 0 ? <span className="cart-button__badge">{count}</span> : null}
    </button>
  )
}
