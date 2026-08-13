// components/CartWidget/CartWidget.jsx
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCartShopping } from "@fortawesome/free-solid-svg-icons";
import { useCart } from "../../hooks/useCart";

export function CartWidget() {
  const { totalQuantity } = useCart();

  return (
    <Link
      to="/cart"
      className="position-relative text-white text-decoration-none"
    >
      <FontAwesomeIcon icon={faCartShopping} size="lg" />
      {totalQuantity > 0 && (
        <span
          className="position-absolute badge rounded-pill bg-danger"
          style={{ top: -8, right: -12, fontSize: "0.65rem" }}
        >
          {totalQuantity}
        </span>
      )}
    </Link>
  );
}
