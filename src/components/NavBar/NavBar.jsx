
import { Navbar, Nav, Container } from "react-bootstrap";
import { Link } from "react-router-dom";
import { CartWidget } from "../CartWidget/CartWidget";

const CATEGORIES = [
  { id: "tecnologia", label: "Tecnología" },
  { id: "hombre", label: "Hombre" },
  { id: "mujer", label: "Mujer" },
  { id: "joyeria", label: "Joyería" },
];

export function NavBar() {
  return (
    <Navbar bg="dark" variant="dark" expand="md" sticky="top">
      <Container>
        <Navbar.Brand as={Link} to="/" className="fw-bold">
          🛍️ MiTienda
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="main-navbar" />
        <Navbar.Collapse id="main-navbar">
          <Nav className="me-auto">
            <Nav.Link as={Link} to="/">
              Home
            </Nav.Link>
            {CATEGORIES.map((cat) => (
              <Nav.Link key={cat.id} as={Link} to={`/category/${cat.id}`}>
                {cat.label}
              </Nav.Link>
            ))}
          </Nav>
          <CartWidget />
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
