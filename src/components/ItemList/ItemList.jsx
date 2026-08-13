// components/ItemList/ItemList.jsx
import { Row, Col } from "react-bootstrap";
import PropTypes from "prop-types";
import { Item } from "../Item/Item";

export function ItemList({ products }) {
  if (products.length === 0) {
    return <p className="text-muted">No hay productos para mostrar.</p>;
  }

  return (
    <Row xs={1} sm={2} md={3} lg={4} className="g-4">
      {products.map((product) => (
        <Col key={product.id}>
          <Item product={product} />
        </Col>
      ))}
    </Row>
  );
}

ItemList.propTypes = {
  products: PropTypes.array.isRequired,
};
