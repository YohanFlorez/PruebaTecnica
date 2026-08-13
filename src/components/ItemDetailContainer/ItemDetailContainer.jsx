// components/ItemDetailContainer/ItemDetailContainer.jsx
import { useParams } from "react-router-dom";
import { Spinner, Alert, Container } from "react-bootstrap";
import { useProductDetail } from "../../hooks/useProductDetail";
import { ItemDetail } from "../ItemDetail/ItemDetail";

export function ItemDetailContainer() {
  const { itemId } = useParams();
  const { product, loading, error } = useProductDetail(itemId);

  return (
    <Container className="py-4">
      {loading && (
        <div className="text-center py-5">
          <Spinner animation="border" role="status" />
        </div>
      )}
      {error && <Alert variant="danger">{error}</Alert>}
      {!loading && !error && product && <ItemDetail product={product} />}
    </Container>
  );
}
