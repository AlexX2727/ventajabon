import './Header.css';

interface HeaderProps {
  cartCount: number;
  onCartClick: () => void;
  showCart: boolean;
}

export function Header({ cartCount, onCartClick, showCart }: HeaderProps) {
  return (
    <header className="header">
      <div className="header-container">
        <div className="logo">
          <h1>🧼 Jabonería Natural</h1>
          <p>Jabones artesanales de calidad premium</p>
        </div>
        <button className="cart-btn" onClick={onCartClick}>
          <span className="cart-icon">🛒</span>
          <span className="cart-count">{cartCount}</span>
          {showCart ? 'Ocultar Carrito' : 'Ver Carrito'}
        </button>
      </div>
    </header>
  );
}
