
import { Button, ButtonGroup } from "react-bootstrap";
import PropTypes from "prop-types";

export function ItemQuantitySelector({ quantity, stock, onIncrease, onDecrease }) {
  return (
    <ButtonGroup className="mb-3">
      <Button
        variant="outline-secondary"
        onClick={onDecrease}
        disabled={quantity <= 1}
      >
        -
      </Button>
      <Button variant="outline-secondary" disabled>
        {quantity}
      </Button>
      <Button
        variant="outline-secondary"
        onClick={onIncrease}
        disabled={quantity >= stock}
      >
        +
      </Button>
    </ButtonGroup>
  );
}

ItemQuantitySelector.propTypes = {
  quantity: PropTypes.number.isRequired,
  stock: PropTypes.number.isRequired,
  onIncrease: PropTypes.func.isRequired,
  onDecrease: PropTypes.func.isRequired,
};
