// components/AddItemButton/AddItemButton.jsx

import { Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import PropTypes from "prop-types";
import { useCart } from "../../hooks/useCart";

export function AddItemButton({ product, quantity }) {
  const { addItem } = useCart();
  const navigate = useNavigate();

  const handleAdd = () => {
    addItem(product, quantity);
    navigate("/cart");
  };

  return (
    <Button variant="dark" onClick={handleAdd}>
      Agregar al carrito
    </Button>
  );
}

AddItemButton.propTypes = {
  product: PropTypes.object.isRequired,
  quantity: PropTypes.number.isRequired,
};
