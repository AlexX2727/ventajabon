import type { CartItem } from '../types';
import './Cart.css';

interface CartProps {
  items: CartItem[];
  onRemoveFromCart: (productId: number) => void;
  onUpdateQuantity: (productId: number, quantity: number) => void;
  onCheckout: () => void;
}

export function Cart({ items, onRemoveFromCart, onUpdateQuantity, onCheckout }: CartProps) {
  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const shippingCost = subtotal > 50 ? 0 : 5;
  const total = subtotal + shippingCost;

  if (items.length === 0) {
    return (
      <div className="cart-empty">
        <div className="empty-icon">🛒</div>
        <h2>Tu carrito está vacío</h2>
        <p>Añade algunos jabones para comenzar tu compra</p>
      </div>
    );
  }

  return (
    <div className="cart-container">
      <div className="cart-header">
        <h2>Carrito de Compras</h2>
        <span className="item-count">{items.length} artículos</span>
      </div>

      <div className="cart-items">
        {items.map((item) => (
          <div key={item.product.id} className="cart-item">
            <div className="item-image">
              <img src={item.product.image} alt={item.product.name} />
            </div>
            <div className="item-info">
              <div className="item-details">
                <h4>{item.product.name}</h4>
                <p className="item-price-unit">${item.product.price.toFixed(2)}</p>
              </div>
              <div className="item-actions">
                <div className="item-quantity">
                  <button
                    onClick={() => onUpdateQuantity(item.product.id, item.quantity - 1)}
                    title="Disminuir"
                  >
                    −
                  </button>
                  <span>{item.quantity}</span>
                  <button
                    onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
                    title="Aumentar"
                  >
                    +
                  </button>
                </div>
                <span className="item-total">${(item.product.price * item.quantity).toFixed(2)}</span>
                <button
                  className="remove-btn"
                  onClick={() => onRemoveFromCart(item.product.id)}
                  title="Eliminar"
                >
                  ✕
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="cart-summary">
        <div className="summary-section">
          <div className="summary-row">
            <span>Subtotal:</span>
            <span className="amount">${subtotal.toFixed(2)}</span>
          </div>
          <div className="summary-row">
            <span>Envío:</span>
            <span className={`amount ${shippingCost === 0 ? 'free' : ''}`}>
              {shippingCost === 0 ? 'GRATIS' : `$${shippingCost.toFixed(2)}`}
            </span>
          </div>
          {subtotal > 50 && (
            <div className="promo-badge">
              ✓ ¡Envío gratis en esta compra!
            </div>
          )}
        </div>

        <div className="summary-total">
          <span>Total a Pagar:</span>
          <span className="total-amount">${total.toFixed(2)}</span>
        </div>

        <button className="checkout-btn" onClick={onCheckout}>
          <span>Ir al Pago</span>
          <span className="arrow">→</span>
        </button>
      </div>
    </div>
  );
}
