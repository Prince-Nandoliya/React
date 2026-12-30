import { useEffect, useState } from "react";
import { Container, Row, Col, Form, Button, Spinner } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import {
  FaCompass,
  FaMagnifyingGlass,
  FaLocationDot,
  FaUsers,
  FaCalendarDays,
  FaArrowRight,
  FaAward,
  FaTag,
  FaHeadset,
  FaShieldHalved,
  FaStar,
  FaQuoteLeft,
} from "react-icons/fa6";
import { getAllTrips } from "../api/Trips";
import TripCard from "../ui/TripCard";

import heroImg from "../../assets/images/hero_luxury_travel.jpg";
import maldivesImg from "../../assets/images/dest_maldives.jpg";
import santoriniImg from "../../assets/images/dest_santorini.jpg";
import swissImg from "../../assets/images/dest_swiss_alps.jpg";
import baliImg from "../../assets/images/dest_bali.jpg";
import fallbackImg from "../../assets/images/trip-fallback.svg";

const POPULAR_DESTINATIONS = [
  {
    name: "Maldives",
    subtitle: "Private Overwater Villas",
    image: maldivesImg,
    query: "Maldives",
  },
  {
    name: "Santorini",
    subtitle: "Aegean Cliffside Sunsets",
    image: santoriniImg,
    query: "Santorini",
  },
  {
    name: "Swiss Alps",
    subtitle: "Alpine Lakes & Chalets",
    image: swissImg,
    query: "Switzerland",
  },
  {
    name: "Ubud, Bali",
    subtitle: "Emerald Terrace Retreats",
    image: baliImg,
    query: "Bali",
  },
];

const WHY_CHOOSE = [
  {
    icon: FaAward,
    title: "Curated Luxury",
    description:
      "Every itinerary and boutique stay is hand-selected for comfort, elegance, and authentic local charm.",
  },
  {
    icon: FaTag,
    title: "Transparent Pricing",
    description:
      "No hidden fees or last-minute surprises. Enjoy exceptional value backed by our best-price promise.",
  },
  {
    icon: FaHeadset,
    title: "24/7 Concierge",
    description:
      "Dedicated travel specialists available around the clock from initial planning to your return home.",
  },
  {
    icon: FaShieldHalved,
    title: "Effortless & Secure",
    description:
      "Instant booking management, protected traveler accounts, and flexible itinerary assistance.",
  },
];

const TESTIMONIALS = [
  {
    name: "Aarav Mehta",
    role: "Santorini Escape",
    initials: "AM",
    quote:
      "Every detail from the sunset suite to our private caldera cruise felt effortless. TripNest truly elevated our honeymoon.",
  },
  {
    name: "Priya Kapoor",
    role: "Swiss Alps Journey",
    initials: "PK",
    quote:
      "Crystal-clear itinerary, stunning mountain lodge, and a concierge team that anticipated everything before we asked.",
  },
  {
    name: "Rohan Desai",
    role: "Bali Wellness Retreat",
    initials: "RD",
    quote:
      "Booking took under two minutes, and the experience felt like a five-star magazine feature come to life. Already planning our next trip.",
  },
];

const Home = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [travelers, setTravelers] = useState("2");
  const [travelDate, setTravelDate] = useState("");

  const [featuredTrips, setFeaturedTrips] = useState([]);
  const [tripsLoading, setTripsLoading] = useState(true);

  useEffect(() => {
    let active = true;
    const loadFeatured = async () => {
      try {
        const data = await getAllTrips();
        if (active && Array.isArray(data)) {
          setFeaturedTrips(data.slice(0, 3));
        }
      } catch {
        // Silently degrade featured section if backend API is temporarily unavailable
        if (active) setFeaturedTrips([]);
      } finally {
        if (active) setTripsLoading(false);
      }
    };
    loadFeatured();
    return () => {
      active = false;
    };
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    if (trimmed) {
      navigate(`/Trips?search=${encodeURIComponent(trimmed)}`);
    } else {
      navigate("/Trips");
    }
  };

  return (
    <>
      {/* 1. Full-Screen Luxury Hero Section */}
      <section className="tn-hero">
        <img
          src={heroImg}
          alt="Luxury cliffside infinity pool resort overlooking turquoise ocean at twilight"
          fetchPriority="high"
          className="tn-hero__bg"
        />
        <div className="tn-hero__overlay" aria-hidden="true" />

        <Container className="tn-hero__content">
          <Row className="align-items-center">
            <Col lg={9} xl={8} className="tn-fade-up">
              <div className="mb-4">
                <span className="tn-eyebrow-pill">
                  <FaCompass aria-hidden="true" />
                  Bespoke Luxury Travel
                </span>
              </div>

              <h1 className="font-display fw-bold display-2 text-white mb-4 lh-sm">
                Discover Your Next{" "}
                <span className="text-gold-light fst-italic">Adventure</span>
              </h1>

              <p
                className="text-white-50 fs-5 mb-4 pb-1"
                style={{ maxWidth: "600px", lineHeight: 1.7 }}
              >
                Explore handpicked destinations, serene coastal sanctuaries, and
                unforgettable cultural journeys curated seamlessly by TripNest.
              </p>

              <div className="d-flex flex-wrap gap-3 mb-5">
                <Button
                  as={Link}
                  to="/Trips"
                  size="lg"
                  className="btn-tn-gold rounded-pill px-4 py-3 d-inline-flex align-items-center gap-2"
                >
                  Explore Trips
                  <FaArrowRight size={14} aria-hidden="true" />
                </Button>
                <Button
                  href="#destinations"
                  size="lg"
                  className="btn-tn-glass rounded-pill px-4 py-3"
                >
                  Popular Destinations
                </Button>
              </div>
            </Col>
          </Row>

          {/* Glassmorphic Destination Search Bar */}
          <search>
            <Form
              onSubmit={handleSearch}
              className="tn-search-card p-3 p-lg-2 mt-2"
            >
              <Row className="g-0 align-items-center">
                <Col lg={5} className="tn-search-divider px-3 py-2">
                  <Form.Label
                    htmlFor="hero-destination"
                    className="d-flex align-items-center gap-2 small fw-bold text-uppercase text-navy mb-1"
                    style={{ fontSize: "0.7rem", letterSpacing: "0.1em" }}
                  >
                    <FaLocationDot className="text-sky" aria-hidden="true" />
                    Destination
                  </Form.Label>
                  <Form.Control
                    id="hero-destination"
                    type="search"
                    placeholder="Where would you like to go?"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    autoCorrect="off"
                    spellCheck={false}
                    className="border-0 shadow-none p-0 bg-transparent text-navy fw-medium"
                  />
                </Col>

                <Col sm={6} lg={3} className="tn-search-divider px-3 py-2">
                  <Form.Label
                    htmlFor="hero-date"
                    className="d-flex align-items-center gap-2 small fw-bold text-uppercase text-navy mb-1"
                    style={{ fontSize: "0.7rem", letterSpacing: "0.1em" }}
                  >
                    <FaCalendarDays className="text-sky" aria-hidden="true" />
                    Travel Date
                  </Form.Label>
                  <Form.Control
                    id="hero-date"
                    type="date"
                    value={travelDate}
                    min={new Date().toISOString().split("T")[0]}
                    onChange={(e) => setTravelDate(e.target.value)}
                    className="border-0 shadow-none p-0 bg-transparent text-navy fw-medium"
                  />
                </Col>

                <Col sm={6} lg={2} className="px-3 py-2">
                  <Form.Label
                    htmlFor="hero-guests"
                    className="d-flex align-items-center gap-2 small fw-bold text-uppercase text-navy mb-1"
                    style={{ fontSize: "0.7rem", letterSpacing: "0.1em" }}
                  >
                    <FaUsers className="text-sky" aria-hidden="true" />
                    Travelers
                  </Form.Label>
                  <Form.Select
                    id="hero-guests"
                    value={travelers}
                    onChange={(e) => setTravelers(e.target.value)}
                    className="border-0 shadow-none p-0 bg-transparent text-navy fw-medium"
                  >
                    <option value="1">1 Guest</option>
                    <option value="2">2 Guests</option>
                    <option value="3">3 Guests</option>
                    <option value="4">4 Guests</option>
                    <option value="5+">5+ Guests</option>
                  </Form.Select>
                </Col>

                <Col lg={2} className="pt-3 pt-lg-0 px-lg-2">
                  <Button
                    type="submit"
                    className="btn-tn-navy w-100 rounded-4 py-3 d-inline-flex align-items-center justify-content-center gap-2"
                  >
                    <FaMagnifyingGlass size={14} aria-hidden="true" />
                    Search
                  </Button>
                </Col>
              </Row>
            </Form>
          </search>
        </Container>
      </section>

      {/* 2. Popular Destinations */}
      <section id="destinations" className="py-5 my-md-4">
        <Container>
          <div className="d-flex flex-column flex-md-row align-items-md-end justify-content-between gap-3 mb-5">
            <div>
              <span className="tn-eyebrow mb-2">Iconic Escapes</span>
              <h2 className="font-display fw-bold display-5 text-navy mb-0">
                Popular Destinations
              </h2>
            </div>
            <Link
              to="/Trips"
              className="text-navy fw-semibold text-decoration-none d-inline-flex align-items-center gap-2"
            >
              View all destinations
              <FaArrowRight size={13} aria-hidden="true" />
            </Link>
          </div>

          <Row xs={1} sm={2} lg={4} className="g-4">
            {POPULAR_DESTINATIONS.map((dest) => (
              <Col key={dest.name}>
                <Link
                  to={`/Trips?search=${encodeURIComponent(dest.query)}`}
                  className="tn-dest-card"
                >
                  <img src={dest.image} alt={dest.name} loading="lazy" />
                  <div className="tn-dest-card__overlay">
                    <span
                      className="text-gold-light small fw-semibold text-uppercase mb-1"
                      style={{ fontSize: "0.72rem", letterSpacing: "0.14em" }}
                    >
                      {dest.subtitle}
                    </span>
                    <h3 className="font-display fw-bold h4 mb-2 text-white">
                      {dest.name}
                    </h3>
                    <span className="small text-white-50 d-inline-flex align-items-center gap-2">
                      Explore trips <FaArrowRight size={11} aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* 3. Featured Trips (Live from API) */}
      <section className="py-5 bg-white border-top border-bottom">
        <Container className="py-md-3">
          <div className="text-center mx-auto mb-5" style={{ maxWidth: "640px" }}>
            <span className="tn-eyebrow mb-2">Signature Collection</span>
            <h2 className="font-display fw-bold display-5 text-navy mb-3">
              Featured Trips
            </h2>
            <p className="text-tn-muted mb-0">
              Our most sought-after journeys, carefully paced and thoughtfully
              designed for discerning explorers.
            </p>
          </div>

          {tripsLoading ? (
            <div className="text-center py-5">
              <Spinner animation="border" style={{ color: "var(--tn-navy)" }} />
              <p className="text-tn-muted small mt-3 mb-0">
                Loading featured trips...
              </p>
            </div>
          ) : featuredTrips.length > 0 ? (
            <>
              <Row xs={1} md={2} lg={3} className="g-4">
                {featuredTrips.map((trip) => (
                  <Col key={trip._id}>
                    <TripCard trip={trip} fallbackImage={fallbackImg} />
                  </Col>
                ))}
              </Row>
              <div className="text-center mt-5">
                <Button
                  as={Link}
                  to="/Trips"
                  className="btn-tn-navy rounded-pill px-5 py-3 d-inline-flex align-items-center gap-2"
                >
                  Explore All Trips
                  <FaArrowRight size={14} aria-hidden="true" />
                </Button>
              </div>
            </>
          ) : (
            <div className="text-center bg-tn-light rounded-4 p-5 border">
              <p className="text-tn-muted mb-3">
                Discover our full collection of curated luxury escapes.
              </p>
              <Button
                as={Link}
                to="/Trips"
                className="btn-tn-gold rounded-pill px-4 py-2"
              >
                Browse Trips
              </Button>
            </div>
          )}
        </Container>
      </section>

      {/* 4. Why Choose TripNest (About) */}
      <section id="about" className="py-5 my-md-4">
        <Container>
          <Row className="align-items-end justify-content-between g-4 mb-5">
            <Col lg={6}>
              <span className="tn-eyebrow mb-2">The TripNest Standard</span>
              <h2 className="font-display fw-bold display-5 text-navy mb-0">
                Why Choose TripNest
              </h2>
            </Col>
            <Col lg={5}>
              <p className="text-tn-muted mb-0" style={{ lineHeight: 1.75 }}>
                We pair insider destination expertise with seamless digital
                booking so every mile feels calm, effortless, and deeply
                rewarding.
              </p>
            </Col>
          </Row>

          <Row xs={1} md={2} lg={4} className="g-4 mb-5">
            {WHY_CHOOSE.map(({ icon: Icon, title, description }) => (
              <Col key={title}>
                <div className="tn-feature-card">
                  <div className="tn-icon-box mb-4">
                    <Icon aria-hidden="true" />
                  </div>
                  <h3 className="font-display fw-bold h5 text-navy mb-2">
                    {title}
                  </h3>
                  <p className="text-tn-muted small mb-0" style={{ lineHeight: 1.7 }}>
                    {description}
                  </p>
                </div>
              </Col>
            ))}
          </Row>

          {/* Subtle Navy Stats Strip */}
          <div className="bg-navy rounded-4 p-4 p-md-5 text-white shadow-lg">
            <Row className="g-4 text-center">
              <Col xs={6} md={3}>
                <div className="font-display fw-bold display-6 text-gold-light">
                  120+
                </div>
                <div className="text-white-50 small mt-1">
                  Curated Destinations
                </div>
              </Col>
              <Col xs={6} md={3}>
                <div className="font-display fw-bold display-6 text-gold-light">
                  15K+
                </div>
                <div className="text-white-50 small mt-1">Happy Travelers</div>
              </Col>
              <Col xs={6} md={3}>
                <div className="font-display fw-bold display-6 text-gold-light">
                  4.9/5
                </div>
                <div className="text-white-50 small mt-1">Guest Satisfaction</div>
              </Col>
              <Col xs={6} md={3}>
                <div className="font-display fw-bold display-6 text-gold-light">
                  24/7
                </div>
                <div className="text-white-50 small mt-1">
                  Concierge Assistance
                </div>
              </Col>
            </Row>
          </div>
        </Container>
      </section>

      {/* 5. Testimonials */}
      <section className="py-5 bg-white border-top border-bottom">
        <Container className="py-md-3">
          <div className="text-center mx-auto mb-5" style={{ maxWidth: "600px" }}>
            <span className="tn-eyebrow mb-2">Traveler Stories</span>
            <h2 className="font-display fw-bold display-5 text-navy mb-0">
              Loved by Explorers
            </h2>
          </div>

          <Row xs={1} md={3} className="g-4">
            {TESTIMONIALS.map((item) => (
              <Col key={item.name}>
                <article className="tn-feature-card d-flex flex-column">
                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <div className="d-flex gap-1 text-gold" aria-label="5 out of 5 stars">
                      {[...Array(5)].map((_, i) => (
                        <FaStar key={i} size={14} aria-hidden="true" />
                      ))}
                    </div>
                    <FaQuoteLeft className="text-sky opacity-50" size={22} aria-hidden="true" />
                  </div>

                  <p className="text-navy flex-grow-1 mb-4" style={{ lineHeight: 1.75 }}>
                    “{item.quote}”
                  </p>

                  <footer className="d-flex align-items-center gap-3 pt-3 border-top">
                    <div
                      className="rounded-circle bg-navy text-gold-light fw-bold d-flex align-items-center justify-content-center flex-shrink-0"
                      style={{ width: 44, height: 44, fontSize: "0.9rem" }}
                      aria-hidden="true"
                    >
                      {item.initials}
                    </div>
                    <div>
                      <strong className="d-block text-navy small">
                        {item.name}
                      </strong>
                      <span className="text-tn-muted small">{item.role}</span>
                    </div>
                  </footer>
                </article>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* 6. Call-to-Action Banner */}
      <section className="py-5 my-md-4">
        <Container>
          <div className="tn-cta-banner p-4 p-md-5 text-center text-lg-start">
            <Row className="align-items-center g-4 p-lg-3">
              <Col lg={8}>
                <span className="tn-eyebrow tn-eyebrow--light mb-3 d-inline-flex">
                  <FaCompass aria-hidden="true" />
                  Begin Your Story
                </span>
                <h2 className="font-display fw-bold display-5 text-white mb-3">
                  Ready for a Journey Worth Remembering?
                </h2>
                <p className="text-white-50 fs-5 mb-0" style={{ maxWidth: "560px" }}>
                  Create your TripNest account today to save your bookings, plan
                  with ease, and unlock curated travel experiences.
                </p>
              </Col>
              <Col lg={4} className="text-lg-end">
                <div className="d-flex flex-column flex-sm-row flex-lg-column justify-content-center align-items-stretch gap-3">
                  <Button
                    as={Link}
                    to="/Trips"
                    size="lg"
                    className="btn-tn-gold rounded-pill px-4 py-3"
                  >
                    Explore Trips
                  </Button>
                  <Button
                    as={Link}
                    to="/login?mode=signup"
                    size="lg"
                    className="btn-tn-glass rounded-pill px-4 py-3"
                  >
                    Create Account
                  </Button>
                </div>
              </Col>
            </Row>
          </div>
        </Container>
      </section>
    </>
  );
};

export default Home;
