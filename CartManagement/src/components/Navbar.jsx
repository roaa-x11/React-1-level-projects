import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { Link } from "react-router-dom";
import { FaShoppingCart, FaHome } from "react-icons/fa";
import {
  Navbar as BootstrapNavbar,
  Nav,
  Container,
  Badge,
} from "react-bootstrap";

const Navbar = () => {
  const { totalItems } = useContext(CartContext);

  return (
    <BootstrapNavbar
      className="shadow-sm py-3 rounded-bottom fixed-top"
      style={{ background: "linear-gradient(145deg,#4b6cb7,#182848)" }}
      expand="lg"
    >
      <Container>
        <BootstrapNavbar.Brand
          as={Link}
          to="/"
          className="text-white fw-bold fs-3 d-flex align-items-center gap-2"
        >
          🛍️ ROAA ALALI
        </BootstrapNavbar.Brand>

        <BootstrapNavbar.Toggle
          aria-controls="basic-navbar-nav"
          className="bg-light"
        />

        <BootstrapNavbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto  align-items-center">
            <Nav.Link
              as={Link}
              to="/"
              className="text-light px-3 fw-medium d-flex align-items-center gap-1"
            >
              <FaHome /> Home
            </Nav.Link>

<Nav.Link
  as={Link}
  to="/checkout"
  className="text-light px-3 fw-medium d-flex align-items-center"
>
  <span className="position-relative d-flex align-items-center gap-1">
    <FaShoppingCart /> Cart
    {totalItems > 0 && (
      <Badge
        pill
        bg="danger"
        className="position-absolute top-0 start-100 translate-middle"
        style={{ fontSize: "0.7rem" }}
      >
        {totalItems}
      </Badge>
    )}
  </span>
</Nav.Link>


          </Nav>
        </BootstrapNavbar.Collapse>
      </Container>
    </BootstrapNavbar>
  );
};

export default Navbar;
