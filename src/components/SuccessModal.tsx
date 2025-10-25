import './SuccessModal.css';

interface SuccessModalProps {
  onClose: () => void;
}

export function SuccessModal({ onClose }: SuccessModalProps) {
  return (
    <div className="success-overlay" onClick={onClose}>
      <div className="success-content" onClick={(e) => e.stopPropagation()}>
        <div className="success-icon">✓</div>
        <h2>¡Compra Exitosa!</h2>
        <p className="success-message">
          Tu pedido ha sido confirmado correctamente.
        </p>
        <div className="success-details">
          <p>
            Recibirás un correo de confirmación con los detalles de tu compra
            y el seguimiento del envío en las próximas horas.
          </p>
          <p className="highlight">
            Gracias por confiar en nosotros 🧼
          </p>
        </div>
        <button className="close-btn" onClick={onClose}>
          Volver a la Tienda
        </button>
      </div>
    </div>
  );
}
