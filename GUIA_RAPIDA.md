# 🧼 Guía Rápida - Tienda de Jabones

## 🚀 Inicio Rápido

### Instalación

```bash
cd "C:\Users\usuario\OneDrive\Desktop\pagina web\mi-proyecto"
npm install
```

### Ejecutar en Desarrollo

```bash
npm run dev
```

Abre en tu navegador: **http://localhost:5173**

---

## 📋 Características Principales

### 1. **Catálogo de Productos**
- 8 jabones artesanales diferentes
- Filtrado por categorías (Aromático, Floral, Natural, Especial)
- Imágenes de alta calidad
- Información detallada de cada producto

### 2. **Carrito de Compras**
- Agregar/eliminar productos
- Ajustar cantidades fácilmente
- Cálculo automático de totales
- Envío gratis para compras > $50
- Vista moderna y responsiva

### 3. **Checkout Profesional**
- Formulario con validación
- Campos requeridos (Nombre, Email, Dirección, Ciudad, Código Postal)
- Resumen detallado del pedido
- Simulación de procesamiento de pago

### 4. **Confirmación de Compra**
- Modal de éxito atractivo
- Mensaje personalizado
- Información sobre seguimiento de envío
- Regresa a la tienda automáticamente

---

## 🎨 Estructura de Componentes

```
App.tsx (Principal)
├── Header
│   ├── Logo y descripción
│   └── Botón del carrito con contador
│
├── ProductList
│   ├── Filtros por categoría
│   └── Grid de ProductCard
│       └── ProductCard (cada producto)
│
├── Cart (Sidebar)
│   ├── Items del carrito
│   └── Resumen y botón Checkout
│
├── CheckoutModal (cuando se clickea Pagar)
│   ├── Resumen del pedido
│   └── Formulario de envío
│
└── SuccessModal (después de confirmar)
    └── Mensaje de éxito
```

---

## 💳 Flujo de Compra

1. **Navegar**: Explora el catálogo y filtra por categoría
2. **Añadir**: Haz click en "Añadir al carrito" en cualquier producto
3. **Ver Carrito**: Click en el botón "🛒 Ver Carrito" en el encabezado
4. **Ajustar**: Modifica cantidades o elimina productos
5. **Pagar**: Click en "Ir al Pago →"
6. **Formulario**: Completa los datos de envío
7. **Confirmar**: Click en "Confirmar Pago"
8. **Éxito**: ¡Verás el modal de confirmación!

---

## 🛠 Personalización

### Cambiar Productos
Edita el array `PRODUCTS` en `src/App.tsx`:

```typescript
{
  id: 1,
  name: 'Nombre del Producto',
  description: 'Descripción...',
  price: 9.99,
  image: 'URL de imagen',
  category: 'Categoría',
  stock: 25,
}
```

### Cambiar Colores
Edita los gradientes en los archivos CSS:
- **Color primario**: `#667eea`
- **Color secundario**: `#764ba2`

### Cambiar Precios de Envío
En `src/App.tsx`, modifica:
```typescript
const shippingCost = subtotal > 50 ? 0 : 5; // Cambiar 50 y 5
```

---

## 📱 Responsivo

La tienda se ve perfecta en:
- ✅ Desktop (pantallas grandes)
- ✅ Tablet (pantallas medianas)
- ✅ Móvil (smartphones)

---

## 🎯 Tecnologías Usadas

- **React 18** - Framework UI
- **TypeScript** - Type safety
- **Vite** - Build tool rápido
- **CSS3** - Estilos modernos
- **Flexbox & Grid** - Layouts responsivos

---

## 📦 Build para Producción

```bash
npm run build
```

Genera carpeta `dist/` lista para producción.

---

## 🐛 Solucionar Problemas

### Las imágenes no cargan
- Verifica que la URL de imagen sea válida
- Usa URLs de Unsplash o Pexels
- Asegúrate de tener conexión a internet

### Errores de compilación
```bash
# Limpia dependencias
rm -r node_modules
rm package-lock.json
npm install
npm run build
```

### El carrito no se actualiza
- Abre la consola (F12) para ver errores
- Recarga la página
- Limpia el caché del navegador

---

## 📞 Contacto y Ayuda

Para cambios adicionales, mejoras o features nuevas:
1. Revisa el archivo `CAMBIOS_REALIZADOS.md`
2. Consulta la documentación de React
3. Personaliza según tus necesidades

---

## ✨ Próximos Pasos

1. **Integrar backend**: Conecta con una API real
2. **Pagos reales**: Usa Stripe o PayPal
3. **Base de datos**: Implementa MongoDB o PostgreSQL
4. **Autenticación**: Añade login de usuarios
5. **Admin panel**: Gestión de productos

---

**¡Tu tienda de jabones está lista! 🧼✨**
