# MiTienda — E-commerce en React

Proyecto de práctica: catálogo, detalle de producto, carrito con Context API
y checkout, usando React + react-router-dom + react-bootstrap + Font Awesome.

## Cómo correrlo

```bash
npm install
npm run dev
```

Abrí `http://localhost:5173`.

Para generar el build de producción:

```bash
npm run build
npm run preview
```

## Estructura

```
src/
  api/productsApi.js          -> acceso a datos (FakeStoreAPI)
  hooks/useProducts.js        -> fetch de listado (con loading/error)
  hooks/useProductDetail.js   -> fetch de un producto
  hooks/useCart.js            -> acceso al contexto del carrito
  context/CartContext.jsx     -> Provider + acciones del carrito
  context/cartReducer.js      -> lógica pura del carrito (inmutable)
  components/
    NavBar/            -> navegación + logo + categorías
    CartWidget/         -> ícono con badge de cantidad
    ItemListContainer/  -> pide productos según categoría de la URL
    ItemList/            -> renderiza grilla de Item
    Item/                -> card de producto individual
    ItemDetailContainer/ -> pide un producto por id de la URL
    ItemDetail/          -> detalle + selector de cantidad + agregar
    ItemQuantitySelector/-> +/- controlado
    AddItemButton/       -> agrega al carrito vía useCart
    Brief/                -> tabla de resumen (usada en Checkout)
    Checkout/             -> pantalla de carrito / confirmación de compra
  pages/Home.jsx
  App.jsx    -> rutas + CartProvider
  main.jsx   -> entry point
```

## Rutas

| Ruta                     | Descripción                          |
|--------------------------|---------------------------------------|
| `/`                      | Catálogo completo                     |
| `/category/:categoryId`  | Catálogo filtrado (tecnologia, hombre, mujer, joyeria) |
| `/item/:itemId`          | Detalle de producto                   |
| `/cart`, `/checkout`     | Resumen de compra y finalización      |

## Principios SOLID aplicados

- **S — Single Responsibility**: cada componente y hook hace una sola cosa.
  `useProducts` solo trae datos; `ItemList` solo renderiza; `AddItemButton`
  solo agrega al carrito.
- **O — Open/Closed**: `ItemListContainer` no cambia si agregás una categoría
  nueva; solo se extiende `CATEGORY_MAP` en `productsApi.js`.
- **L — Liskov Substitution**: todo `Item` cumple el mismo contrato de props
  (`id, title, price, image`), por lo que es intercambiable en cualquier lista.
- **I — Interface Segregation**: hooks pequeños y con una sola responsabilidad
  (`useCart`, `useProducts`, `useProductDetail`) en vez de un hook monolítico;
  cada componente recibe solo las props que necesita.
- **D — Dependency Inversion**: los componentes de UI dependen de
  abstracciones (`api/productsApi.js`, `context/CartContext`), nunca de
  `fetch` ni de la librería de contexto directamente en cada componente.

## Buenas prácticas de hooks aplicadas (evitando los errores típicos)

- Arrays de dependencias siempre explícitos (`[]`, `[categoryId]`, etc.).
- Estado del carrito actualizado de forma inmutable (`cartReducer.js`),
  nunca mutado directamente.
- `useState` de inputs siempre inicializado (nunca `undefined`).
- Flag `active` en los `useEffect` de fetch para evitar actualizar estado
  en un componente desmontado (evita warnings y condiciones de carrera).
