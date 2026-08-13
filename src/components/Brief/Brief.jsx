
import { Table, Button } from "react-bootstrap";
import PropTypes from "prop-types";

export function Brief({ items, totalPrice, onRemove }) {
  if (items.length === 0) {
    return <p className="text-muted">Tu carrito está vacío.</p>;
  }

  return (
    <>
      <Table responsive hover>
        <thead>
          <tr>
            <th></th>
            <th>Producto</th>
            <th className="text-end">Precio</th>
            <th className="text-center">Cantidad</th>
            <th className="text-end">Subtotal</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr key={item.id}>
              <td style={{ width: 60 }}>
                <img
                  src={item.image}
                  alt={item.title}
                  style={{ width: 48, height: 48, objectFit: "contain" }}
                />
              </td>
              <td>{item.title}</td>
              <td className="text-end">${item.price.toFixed(2)}</td>
              <td className="text-center">{item.quantity}</td>
              <td className="text-end">
                ${(item.price * item.quantity).toFixed(2)}
              </td>
              <td className="text-end">
                {onRemove && (
                  <Button
                    size="sm"
                    variant="outline-danger"
                    onClick={() => onRemove(item.id)}
                  >
                    Quitar
                  </Button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
      <h4 className="text-end">Total: ${totalPrice.toFixed(2)}</h4>
    </>
  );
}

Brief.propTypes = {
  items: PropTypes.array.isRequired,
  totalPrice: PropTypes.number.isRequired,
  onRemove: PropTypes.func,
};
