import { useContext, useEffect, useState } from "react";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import Button from "react-bootstrap/Button";
import { NavLink, Link, useLocation, useNavigate } from "react-router-dom";
import { FaCompass, FaRightFromBracket, FaSuitcaseRolling } from "react-icons/fa6";
import { authContext } from "../../context/AuthContext";
import { auth } from "../../config/Firebase";
import { signOut } from "firebase/auth";

function NavbarComponents() {
  const { user } = useContext(authContext);
  const navigate = useNavigate();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [expanded, setExpanded] = useState(false);

  const isOverlayPage =
    location.pathname === "/" || location.pathname === "/login";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      setExpanded(false);
      navigate("/login");
    } catch (error) {
      console.error(error.message);
    }
  };

  const handleSectionLink = (sectionId) => (e) => {
    e.preventDefault();
    setExpanded(false);
    if (location.pathname === "/") {
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }
    navigate(`/#${sectionId}`);
  };

  const solidNav = scrolled || !isOverlayPage || expanded;

  return (
    <Navbar
      expand="lg"
      fixed="top"
      variant="dark"
      expanded={expanded}
      onToggle={setExpanded}
      className={`tn-navbar ${
        solidNav ? "tn-navbar--solid" : "tn-navbar--transparent"
      }`}
    >
      <Container>
        <Navbar.Brand
          as={Link}
          to="/"
          onClick={() => setExpanded(false)}
          className="d-inline-flex align-items-center gap-2 text-decoration-none"
        >
          <span className="tn-brand-mark">
            <FaCompass size={18} />
          </span>
          <span
            className="font-display fw-bold fs-4 text-white"
            style={{ letterSpacing: "0.05em" }}
          >
            Trip<span className="text-gold-light">Nest</span>
          </span>
        </Navbar.Brand>

        <Navbar.Toggle
          aria-controls="tripnest-navbar-nav"
          aria-label="Toggle navigation"
          className="border-0 shadow-none"
        />

        <Navbar.Collapse id="tripnest-navbar-nav">
          <Nav className="mx-auto align-items-lg-center gap-lg-1 my-2 my-lg-0">
            <Nav.Link
              as={NavLink}
              to="/"
              end
              className="tn-nav-link"
              onClick={() => setExpanded(false)}
            >
              Home
            </Nav.Link>
            <Nav.Link
              as={NavLink}
              to="/Trips"
              className="tn-nav-link"
              onClick={() => setExpanded(false)}
            >
              Trips
            </Nav.Link>
            <Nav.Link
              href="/#about"
              className="tn-nav-link"
              onClick={handleSectionLink("about")}
            >
              About
            </Nav.Link>
            <Nav.Link
              href="/#contact"
              className="tn-nav-link"
              onClick={handleSectionLink("contact")}
            >
              Contact
            </Nav.Link>
            {user && (
              <Nav.Link
                as={NavLink}
                to="/my-bookings"
                className="tn-nav-link d-inline-flex align-items-center gap-1"
                onClick={() => setExpanded(false)}
              >
                <FaSuitcaseRolling size={14} aria-hidden="true" />
                My Bookings
              </Nav.Link>
            )}
          </Nav>

          <div className="d-flex flex-column flex-lg-row align-items-stretch align-items-lg-center gap-2 mt-3 mt-lg-0">
            {user ? (
              <Button
                variant="outline-light"
                size="sm"
                className="rounded-pill px-3 py-2 d-inline-flex align-items-center justify-content-center gap-2 border-opacity-50"
                onClick={handleLogout}
              >
                <FaRightFromBracket size={14} aria-hidden="true" />
                Logout
              </Button>
            ) : (
              <>
                <Button
                  as={Link}
                  to="/login"
                  size="sm"
                  className="btn-tn-glass rounded-pill px-3 py-2 text-center"
                  onClick={() => setExpanded(false)}
                >
                  Login
                </Button>
                <Button
                  as={Link}
                  to="/login?mode=signup"
                  size="sm"
                  className="btn-tn-gold rounded-pill px-4 py-2 text-center"
                  onClick={() => setExpanded(false)}
                >
                  Sign Up
                </Button>
              </>
            )}
          </div>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default NavbarComponents;
