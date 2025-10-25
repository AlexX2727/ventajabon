# 🧼 Tienda de Jabones - Aplicación React

Una aplicación de e-commerce moderna y responsiva para vender jabones artesanales, construida con **React + TypeScript + Vite**.

## Características

✨ **Catálogo de Productos**
- 8 productos de jabones artesanales diferentes
- Imágenes de alta calidad desde Unsplash
- Filtrado por categorías (Aromático, Floral, Natural, Especial)
- Información detallada de cada producto

🛒 **Carrito de Compras**
- Agregar/eliminar productos
- Ajustar cantidades
- Cálculo automático de totales
- Envío gratis para compras mayores a $50
- Interfaz intuitiva y responsiva

💳 **Experiencia de Compra**
- Header sticky con contador del carrito
- Vista lateral del carrito (toggle)
- Checkout simulado
- Diseño moderno con gradientes y animaciones

📱 **Diseño Responsivo**
- Funciona perfectamente en desktop, tablet y móvil
- Grid layout adaptable
- Botones y controles optimizados para touch

## Estructura del Proyecto

```
src/
├── App.tsx                 # Componente principal con lógica del carrito
├── App.css                 # Estilos globales de la aplicación
├── index.css               # Estilos base y configuración global
├── types/
│   └── index.ts           # Tipos TypeScript (Product, CartItem)
└── components/
    ├── Header.tsx         # Encabezado con logo y botón carrito
    ├── Header.css
    ├── ProductList.tsx    # Lista de productos con filtros
    ├── ProductList.css
    ├── ProductCard.tsx    # Tarjeta individual de producto
    ├── ProductCard.css
    ├── Cart.tsx           # Carrito de compras
    └── Cart.css
```

## Componentes

### Header
- Logo y descripción de la tienda
- Botón para mostrar/ocultar carrito
- Badge con cantidad de artículos en el carrito

### ProductList
- Filtros por categoría
- Grid responsiva de productos
- Búsqueda automática de categorías

### ProductCard
- Imagen del producto
- Nombre y descripción
- Categoría y estado de stock
- Precio y botón "Añadir al carrito"
- Animaciones al pasar el mouse

### Cart
- Lista de artículos con imágenes
- Control de cantidad (+-) para cada artículo
- Botón para eliminar productos
- Cálculo de subtotal, envío y total
- Mensaje de envío gratis (si aplica)
- Botón de checkout

## Tipos de Datos

```typescript
interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  stock: number;
}

interface CartItem {
  product: Product;
  quantity: number;
}
```

## Productos Disponibles

1. **Jabón de Lavanda** - $8.99
2. **Jabón de Menta y Eucalipto** - $9.99
3. **Jabón de Rosa** - $10.99
4. **Jabón de Carbón Activado** - $11.99
5. **Jabón de Miel y Avena** - $12.99
6. **Jabón de Café y Cacao** - $13.99
7. **Jabón de Cítricos** - $9.49
8. **Jabón de Té Verde** - $14.99

## Instrucciones de Uso

### Instalación
```bash
cd mi-proyecto
npm install
```

### Desarrollo
```bash
npm run dev
```
Abre http://localhost:5173 en tu navegador

### Compilación
```bash
npm run build
```

## Funcionalidades Implementadas

✅ Estado con hooks (useState, useMemo)
✅ Filtrado de productos por categoría
✅ Agregar/eliminar items del carrito
✅ Actualizar cantidades
✅ Cálculo de totales con envío dinámico
✅ Interfaz responsiva con CSS Grid/Flexbox
✅ Animaciones suaves y transiciones
✅ TypeScript para type safety
✅ Componentes reutilizables

## Próximas Mejoras (Opcionales)

- Persistencia del carrito en localStorage
- Búsqueda de productos
- Página de detalle de producto
- Integración con API backend
- Autenticación de usuario
- Historial de compras
- Reseñas y calificaciones

## Colores y Diseño

- **Gradiente Principal**: #667eea → #764ba2
- **Texto**: #333
- **Fondo**: Gradiente claro (#f5f7fa → #c3cfe2)
- **Acentos**: Verdes para stock, rojo para acciones destructivas

## Licencia

Este proyecto es de demostración educativa.
