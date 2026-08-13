// components/ItemDetail/ItemDetail.jsx
import { useState } from "react";
import { Row, Col, Badge } from "react-bootstrap";
import PropTypes from "prop-types";
import { ItemQuantitySelector } from "../ItemQuantitySelector/ItemQuantitySelector";
import { AddItemButton } from "../AddItemButton/AddItemButton";

export function ItemDetail({ product }) {
  const [quantity, setQuantity] = useState(1);

  return (
    <Row className="g-4 align-items-start">
      <Col md={5}>
        <img
          src={product.image}
          alt={product.title}
          className="img-fluid"
          style={{ maxHeight: 380, objectFit: "contain" }}
        />
      </Col>
      <Col md={7}>
        <Badge bg="secondary" className="mb-2 text-uppercase">
          {product.category}
        </Badge>
        <h2>{product.title}</h2>
        <p className="text-muted">{product.description}</p>
        <h3 className="mb-3">${product.price.toFixed(2)}</h3>

        <ItemQuantitySelector
          quantity={quantity}
          stock={product.stock}
          onIncrease={() => setQuantity((q) => Math.min(q + 1, product.stock))}
          onDecrease={() => setQuantity((q) => Math.max(q - 1, 1))}
        />

        <div>
          <AddItemButton product={product} quantity={quantity} />
        </div>
      </Col>
    </Row>
  );
}

ItemDetail.propTypes = {
  product: PropTypes.shape({
    id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
    title: PropTypes.string.isRequired,
    price: PropTypes.number.isRequired,
    description: PropTypes.string.isRequired,
    category: PropTypes.string.isRequired,
    image: PropTypes.string.isRequired,
    stock: PropTypes.number.isRequired,
  }).isRequired,
};
