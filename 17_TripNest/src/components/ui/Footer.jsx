import { Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";
import {
  FaCompass,
  FaEnvelope,
  FaPhone,
  FaLocationDot,
  FaClock,
  FaInstagram,
  FaXTwitter,
  FaFacebookF,
  FaYoutube,
} from "react-icons/fa6";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="contact" className="tn-footer pt-5 pb-4 mt-auto">
      <Container className="pt-3">
        <Row className="g-4 g-lg-5 pb-5 border-bottom border-secondary border-opacity-25">
          {/* Brand Column */}
          <Col lg={4} md={6}>
            <Link
              to="/"
              className="d-inline-flex align-items-center gap-2 text-decoration-none mb-3"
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
            </Link>
            <p className="text-white-50 mb-4" style={{ maxWidth: "340px", lineHeight: 1.75 }}>
              Handcrafted luxury journeys, boutique stays, and effortless booking
              designed for travelers who seek the extraordinary.
            </p>
            <div className="d-flex gap-2">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="tn-social-btn"
                aria-label="TripNest on Instagram"
              >
                <FaInstagram size={16} />
              </a>
              <a
                href="https://x.com"
                target="_blank"
                rel="noreferrer"
                className="tn-social-btn"
                aria-label="TripNest on X"
              >
                <FaXTwitter size={16} />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="tn-social-btn"
                aria-label="TripNest on Facebook"
              >
                <FaFacebookF size={16} />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                className="tn-social-btn"
                aria-label="TripNest on YouTube"
              >
                <FaYoutube size={16} />
              </a>
            </div>
          </Col>

          {/* Quick Links */}
          <Col lg={2} md={6} xs={6}>
            <h6 className="text-white fw-bold text-uppercase small mb-3" style={{ letterSpacing: "0.14em" }}>
              Explore
            </h6>
            <ul className="list-unstyled d-flex flex-column gap-2 mb-0">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/Trips">All Trips</Link></li>
              <li><Link to="/#about">About Us</Link></li>
              <li><Link to="/my-bookings">My Bookings</Link></li>
              <li><Link to="/login">Login / Sign Up</Link></li>
            </ul>
          </Col>

          {/* Popular Destinations */}
          <Col lg={2} md={6} xs={6}>
            <h6 className="text-white fw-bold text-uppercase small mb-3" style={{ letterSpacing: "0.14em" }}>
              Destinations
            </h6>
            <ul className="list-unstyled d-flex flex-column gap-2 mb-0">
              <li><Link to="/Trips?search=Maldives">Maldives</Link></li>
              <li><Link to="/Trips?search=Santorini">Santorini</Link></li>
              <li><Link to="/Trips?search=Switzerland">Swiss Alps</Link></li>
              <li><Link to="/Trips?search=Bali">Ubud, Bali</Link></li>
              <li><Link to="/Trips?search=Goa">Coastal India</Link></li>
            </ul>
          </Col>

          {/* Contact Info */}
          <Col lg={4} md={6}>
            <h6 className="text-white fw-bold text-uppercase small mb-3" style={{ letterSpacing: "0.14em" }}>
              Concierge Desk
            </h6>
            <ul className="list-unstyled d-flex flex-column gap-3 mb-0 text-white-50">
              <li className="d-flex align-items-start gap-2">
                <FaLocationDot className="text-gold-light mt-1 flex-shrink-0" />
                <span>42 Marina Boulevard, Suite 800, Mumbai, India</span>
              </li>
              <li className="d-flex align-items-center gap-2">
                <FaPhone className="text-gold-light flex-shrink-0" />
                <a href="tel:+919876543210">+91 98765 43210</a>
              </li>
              <li className="d-flex align-items-center gap-2">
                <FaEnvelope className="text-gold-light flex-shrink-0" />
                <a href="mailto:concierge@tripnest.com">concierge@tripnest.com</a>
              </li>
              <li className="d-flex align-items-center gap-2">
                <FaClock className="text-gold-light flex-shrink-0" />
                <span>24/7 Traveler Assistance</span>
              </li>
            </ul>
          </Col>
        </Row>

        <div className="d-flex flex-column flex-md-row justify-content-between align-items-center gap-2 pt-4 small text-white-50">
          <p className="mb-0">
            © {currentYear} <span className="text-white fw-semibold">TripNest</span>. All rights reserved.
          </p>
          <p className="mb-0">Crafted for unforgettable journeys worldwide.</p>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
