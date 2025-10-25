import type { Product } from '../types';
import { ProductCard } from './ProductCard';
import './ProductList.css';

interface ProductListProps {
  products: Product[];
  onAddToCart: (product: Product) => void;
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
}

export function ProductList({
  products,
  onAddToCart,
  selectedCategory,
  onCategoryChange,
}: ProductListProps) {
  const categories = ['Todos', ...new Set(products.map((p) => p.category))];

  const filteredProducts =
    selectedCategory === 'Todos'
      ? products
      : products.filter((p) => p.category === selectedCategory);

  return (
    <div className="product-list-container">
      <div className="filters">
        <h3>Categorías</h3>
        <div className="category-buttons">
          {categories.map((category) => (
            <button
              key={category}
              className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
              onClick={() => onCategoryChange(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      <div className="products-grid">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={onAddToCart}
            />
          ))
        ) : (
          <p className="no-products">No hay productos en esta categoría</p>
        )}
      </div>
    </div>
  );
}
