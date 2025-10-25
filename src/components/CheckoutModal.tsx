import { useState } from 'react';
import type { CartItem } from '../types';
import './CheckoutModal.css';

interface CheckoutModalProps {
  items: CartItem[];
  total: number;
  onClose: () => void;
  onConfirm: () => void;
}

export function CheckoutModal({ items, total, onClose, onConfirm }: CheckoutModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    address: '',
    city: '',
    zipCode: '',
  });

  const [isProcessing, setIsProcessing] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (
      !formData.name ||
      !formData.email ||
      !formData.address ||
      !formData.city ||
      !formData.zipCode
    ) {
      alert('Por favor completa todos los campos');
      return;
    }

    setIsProcessing(true);

    // Simular procesamiento de pago
    setTimeout(() => {
      setIsProcessing(false);
      onConfirm();
    }, 2000);
  };

  const shippingCost = total > 50 ? 0 : 5;
  const finalTotal = total + shippingCost;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>×</button>

        <div className="modal-header">
          <h2>Completar Compra</h2>
          <p>Ingresa tus datos para proceder con el pago</p>
        </div>

        <div className="modal-body">
          <div className="order-summary">
            <h3>Resumen de tu Pedido</h3>
            <div className="order-items">
              {items.map((item) => (
                <div key={item.product.id} className="order-item">
                  <span>{item.product.name}</span>
                  <span>x{item.quantity}</span>
                  <span className="price">${(item.product.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>
            <div className="order-totals">
              <div className="total-row">
                <span>Subtotal:</span>
                <span>${total.toFixed(2)}</span>
              </div>
              <div className="total-row">
                <span>Envío:</span>
                <span>${shippingCost.toFixed(2)}</span>
              </div>
              {total > 50 && <p className="free-ship-badge">✓ ¡Envío Gratis!</p>}
              <div className="total-row total-price">
                <span>Total:</span>
                <span>${finalTotal.toFixed(2)}</span>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="checkout-form">
            <h3>Datos de Envío</h3>

            <div className="form-group">
              <label htmlFor="name">Nombre Completo *</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Juan Pérez"
                disabled={isProcessing}
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Correo Electrónico *</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="tu@email.com"
                disabled={isProcessing}
              />
            </div>

            <div className="form-group">
              <label htmlFor="address">Dirección *</label>
              <input
                type="text"
                id="address"
                name="address"
                value={formData.address}
                onChange={handleChange}
                placeholder="Calle Principal 123"
                disabled={isProcessing}
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="city">Ciudad *</label>
                <input
                  type="text"
                  id="city"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  placeholder="Tu Ciudad"
                  disabled={isProcessing}
                />
              </div>

              <div className="form-group">
                <label htmlFor="zipCode">Código Postal *</label>
                <input
                  type="text"
                  id="zipCode"
                  name="zipCode"
                  value={formData.zipCode}
                  onChange={handleChange}
                  placeholder="12345"
                  disabled={isProcessing}
                />
              </div>
            </div>

            <div className="form-actions">
              <button
                type="button"
                className="cancel-btn"
                onClick={onClose}
                disabled={isProcessing}
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="pay-btn"
                disabled={isProcessing}
              >
                {isProcessing ? 'Procesando...' : 'Confirmar Pago'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
