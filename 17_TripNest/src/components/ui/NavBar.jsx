import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import Button from "react-bootstrap/Button";
import { NavLink } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { useContext } from "react";

import { authContext } from "../../context/AuthContext";
import { auth } from "../../config/Firebase";
import { signOut } from "firebase/auth";

function NavbarComponents() {
  const { user } = useContext(authContext);
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate("/login");
    } catch (error) {
      console.log(error.message);
    }
  };

  return (
    <Navbar expand="lg" className="bg-body-tertiary">
      <Container>
        <Navbar.Brand href="#home">✦ TRIPNEST</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            <Nav.Link as={NavLink} to={"/"}>
              Home
            </Nav.Link>
            <Nav.Link as={NavLink} to={"/Trips"}>
              Trips
            </Nav.Link>

            <Nav.Link as={NavLink} to={"/my-bookings"}>
              my-bookings
            </Nav.Link>
            {user ? (
              <Button
                variant="outline-danger"
                className="ms-lg-2"
                onClick={handleLogout}
              >
                Logout
              </Button>
            ) : (
              <Nav.Link as={NavLink} to="/login">
                Login
              </Nav.Link>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default NavbarComponents;
