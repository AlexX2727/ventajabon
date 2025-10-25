import { useState, useMemo } from 'react'
import type { Product, CartItem } from './types'
import { Header } from './components/Header'
import { ProductList } from './components/ProductList'
import { Cart } from './components/Cart'
import { CheckoutModal } from './components/CheckoutModal'
import { SuccessModal } from './components/SuccessModal'
import './App.css'

// Datos de ejemplo de productos
const PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'Jabón de Lavanda',
    description: 'Jabón artesanal con aceite esencial de lavanda. Perfecto para relajarse.',
    price: 8.99,
    image: 'https://images.unsplash.com/photo-1584305574647-0cc949a2bb9f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
    category: 'Aromático',
    stock: 25,
  },
  {
    id: 2,
    name: 'Jabón de Menta y Eucalipto',
    description: 'Jabón refrescante con propiedades despertantes y energizantes.',
    price: 9.99,
    image: 'https://images.unsplash.com/photo-1546552768-9e3a94b38a59?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
    category: 'Aromático',
    stock: 20,
  },
  {
    id: 3,
    name: 'Jabón de Rosa',
    description: 'Jabón delicado con pétalos de rosa natural. Ideal para pieles sensibles.',
    price: 10.99,
    image: 'https://images.unsplash.com/photo-1589060040782-234fa4ee0b61?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
    category: 'Floral',
    stock: 15,
  },
  {
    id: 4,
    name: 'Jabón de Carbón Activado',
    description: 'Jabón desintoxicante para piel profunda y limpieza efectiva.',
    price: 11.99,
    image: 'https://images.unsplash.com/photo-1578499177313-0416e8f509e6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
    category: 'Especial',
    stock: 30,
  },
  {
    id: 5,
    name: 'Jabón de Miel y Avena',
    description: 'Jabón nutritivo con miel pura y avena coloidal. Suaviza la piel.',
    price: 12.99,
    image: 'https://plus.unsplash.com/premium_photo-1677776519079-184fdc8f5c6d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
    category: 'Natural',
    stock: 18,
  },
  {
    id: 6,
    name: 'Jabón de Café y Cacao',
    description: 'Jabón exfoliante natural que rejuvenece la piel y estimula la circulación.',
    price: 13.99,
    image: 'https://plus.unsplash.com/premium_photo-1664544673662-e80e311da294?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
    category: 'Natural',
    stock: 22,
  },
  {
    id: 7,
    name: 'Jabón de Cítricos',
    description: 'Jabón energizante con aceites esenciales de naranja y limón.',
    price: 9.49,
    image: 'https://images.unsplash.com/photo-1589060040782-234fa4ee0b61?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
    category: 'Aromático',
    stock: 28,
  },
  {
    id: 8,
    name: 'Jabón de Té Verde',
    description: 'Jabón antioxidante con té verde orgánico. Protege la piel del envejecimiento.',
    price: 14.99,
    image: 'https://plus.unsplash.com/premium_photo-1677776518705-70b21cbc4d47?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
    category: 'Especial',
    stock: 12,
  },
]

function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([])
  const [showCart, setShowCart] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState('Todos')
  const [showCheckoutModal, setShowCheckoutModal] = useState(false)
  const [showSuccessModal, setShowSuccessModal] = useState(false)

  const cartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  )

  const cartTotal = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
    [cartItems]
  )

  const handleAddToCart = (product: Product) => {
    setCartItems((prev) => {
      const existingItem = prev.find((item) => item.product.id === product.id)
      if (existingItem) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }
      return [...prev, { product, quantity: 1 }]
    })
  }

  const handleRemoveFromCart = (productId: number) => {
    setCartItems((prev) => prev.filter((item) => item.product.id !== productId))
  }

  const handleUpdateQuantity = (productId: number, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveFromCart(productId)
      return
    }
    setCartItems((prev) =>
      prev.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    )
  }

  const handleCheckoutClick = () => {
    setShowCheckoutModal(true)
  }

  const handleCheckoutConfirm = () => {
    setShowCheckoutModal(false)
    setShowSuccessModal(true)
  }

  const handleSuccessClose = () => {
    setShowSuccessModal(false)
    setCartItems([])
    setShowCart(false)
  }

  return (
    <div className="app">
      <Header
        cartCount={cartCount}
        onCartClick={() => setShowCart(!showCart)}
        showCart={showCart}
      />

      <main className="main-content">
        <div className="content-wrapper">
          <ProductList
            products={PRODUCTS}
            onAddToCart={handleAddToCart}
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
          />

          {showCart && (
            <aside className="cart-sidebar">
              <Cart
                items={cartItems}
                onRemoveFromCart={handleRemoveFromCart}
                onUpdateQuantity={handleUpdateQuantity}
                onCheckout={handleCheckoutClick}
              />
            </aside>
          )}
        </div>
      </main>

      {showCheckoutModal && (
        <CheckoutModal
          items={cartItems}
          total={cartTotal}
          onClose={() => setShowCheckoutModal(false)}
          onConfirm={handleCheckoutConfirm}
        />
      )}

      {showSuccessModal && <SuccessModal onClose={handleSuccessClose} />}
    </div>
  )
}

export default App
