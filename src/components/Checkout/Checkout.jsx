// components/Checkout/Checkout.jsx
import { useState } from "react";
import { Container, Button, Alert } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { useCart } from "../../hooks/useCart";
import { Brief } from "../Brief/Brief";

export function Checkout() {
  const { items, totalPrice, removeItem, clearCart } = useCart();
  const [confirmed, setConfirmed] = useState(false);
  const navigate = useNavigate();

  const handleFinish = () => {
    clearCart();
    setConfirmed(true);
    setTimeout(() => navigate("/"), 2500);
  };

  if (confirmed) {
    return (
      <Container className="py-5 text-center">
        <Alert variant="success">
          ¡Gracias por tu compra! Te estamos redirigiendo al inicio…
        </Alert>
      </Container>
    );
  }

  return (
    <Container className="py-4">
      <h2 className="mb-4">Resumen de tu compra</h2>
      <Brief items={items} totalPrice={totalPrice} onRemove={removeItem} />
      {items.length > 0 && (
        <div className="text-end mt-3">
          <Button variant="success" onClick={handleFinish}>
            Finalizar compra
          </Button>
        </div>
      )}
    </Container>
  );
}
