
import { Spinner, Alert, Container } from "react-bootstrap";
import PropTypes from "prop-types";
import { useParams } from "react-router-dom";
import { useProducts } from "../../hooks/useProducts";
import { ItemList } from "../ItemList/ItemList";

export function ItemListContainer({ greeting }) {
  const { categoryId } = useParams();
  const { products, loading, error } = useProducts(categoryId);

  return (
    <Container className="py-4">
      <h2 className="mb-4">{greeting}</h2>

      {loading && (
        <div className="text-center py-5">
          <Spinner animation="border" role="status" />
        </div>
      )}

      {error && <Alert variant="danger">{error}</Alert>}

      {!loading && !error && <ItemList products={products} />}
    </Container>
  );
}

ItemListContainer.propTypes = {
  greeting: PropTypes.string,
};

ItemListContainer.defaultProps = {
  greeting: "Nuestros productos",
};
