
// -----------------------------------------------------------------------

const BASE_URL = "https://fakestoreapi.com";

// Mapeamos las categorías de la API externa a categorías "de negocio"
// propias, para no acoplar la UI a nombres/estructura de un tercero.
const CATEGORY_MAP = {
  tecnologia: "electronics",
  hombre: "men's clothing",
  mujer: "women's clothing",
  joyeria: "jewelery",
};

const mapProduct = (raw) => ({
  id: raw.id,
  title: raw.title,
  price: raw.price,
  description: raw.description,
  category: raw.category,
  image: raw.image,
  stock: 10, // la API no trae stock; lo simulamos como constante de negocio
});

/**
 * Devuelve todos los productos.
 * @returns {Promise<Array>}
 */
export async function getProducts() {
  const res = await fetch(`${BASE_URL}/products`);
  if (!res.ok) throw new Error("No se pudieron obtener los productos");
  const data = await res.json();
  return data.map(mapProduct);
}

/**
 * Devuelve los productos de una categoría de negocio (tecnologia, hombre, etc).
 * @param {string} categoryId
 * @returns {Promise<Array>}
 */
export async function getProductsByCategory(categoryId) {
  const externalCategory = CATEGORY_MAP[categoryId];
  if (!externalCategory) {
    // Categoría desconocida: devolvemos vacío en lugar de romper la UI
    return [];
  }
  const res = await fetch(
    `${BASE_URL}/products/category/${encodeURIComponent(externalCategory)}`
  );
  if (!res.ok) throw new Error("No se pudieron obtener los productos");
  const data = await res.json();
  return data.map(mapProduct);
}

/**
 * Devuelve un único producto por id.
 * @param {string|number} id
 * @returns {Promise<Object>}
 */
export async function getProductById(id) {
  const res = await fetch(`${BASE_URL}/products/${id}`);
  if (!res.ok) throw new Error("Producto no encontrado");
  const data = await res.json();
  return mapProduct(data);
}
