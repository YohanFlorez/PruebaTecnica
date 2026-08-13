
import { useEffect, useState } from "react";
import { getProducts, getProductsByCategory } from "../api/productsApi";

export function useProducts(categoryId) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true; // evita setState si el componente se desmontó

    setLoading(true);
    setError(null);

    const request = categoryId
      ? getProductsByCategory(categoryId)
      : getProducts();

    request
      .then((data) => {
        if (active) setProducts(data);
      })
      .catch((err) => {
        if (active) setError(err.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [categoryId]);

  return { products, loading, error };
}
