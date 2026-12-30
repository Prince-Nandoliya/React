import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getTripById } from "../api/Trips";
import {
  Card,
  Container,
  Row,
  Col,
  Badge,
  Accordion,
  Button,
  Modal,
  Form,
  Alert,
} from "react-bootstrap";
import {
  FaArrowLeft,
  FaLocationDot,
  FaClock,
  FaStar,
  FaSignal,
  FaCalendarDays,
  FaCircleCheck,
  FaCircleXmark,
  FaShieldHalved,
  FaHeadset,
} from "react-icons/fa6";
import Loading from "../ui/Loding";
import fallbackImg from "../../assets/images/trip-fallback.svg";

const formatPrice = (price) => {
  const num = Number(price);
  if (Number.isNaN(num)) return price;
  return `₹${num.toLocaleString("en-IN")}`;
};

const TripsDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [trip, setTrip] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [img, setImg] = useState("");
  const [showInquiry, setShowInquiry] = useState(false);
  const [inquirySent, setInquirySent] = useState(false);

  useEffect(() => {
    const getTripsDetails = async () => {
      try {
        setLoading(true);
        setError("");
        const data = await getTripById(id);
        setTrip(data);
        setImg("");
      } catch (err) {
        setError(err.message || "Unable to load trip details.");
      } finally {
        setLoading(false);
      }
    };
    getTripsDetails();
  }, [id]);

  const handleInquirySubmit = (e) => {
    e.preventDefault();
    setInquirySent(true);
  };

  if (loading) {
    return <Loading message="Preparing trip itinerary and gallery..." />;
  }

  if (error || !trip) {
    return (
      <section className="tn-page-hero min-vh-100 d-flex align-items-center">
        <Container className="text-center py-5">
          <h2 className="font-display fw-bold text-white mb-3">
            {error ? "Could Not Load Trip" : "Trip Not Found"}
          </h2>
          <p className="text-white-50 mb-4">
            {error || "This destination package may have been removed or updated."}
          </p>
          <Button
            className="btn-tn-gold rounded-pill px-4 py-2"
            onClick={() => navigate("/Trips")}
          >
            Back to All Trips
          </Button>
        </Container>
      </section>
    );
  }

  const mainImage =
    Array.isArray(trip.images) && trip.images[0]
      ? trip.images[0]
      : fallbackImg;
  const gallery =
    Array.isArray(trip.gallery) && trip.gallery.length > 0
      ? trip.gallery
      : Array.isArray(trip.images) && trip.images.length > 0
      ? trip.images
      : [];
  const highlights = Array.isArray(trip.highlights) ? trip.highlights : [];
  const itinerary = Array.isArray(trip.itinerary) ? trip.itinerary : [];
  const inclusions = Array.isArray(trip.inclusions) ? trip.inclusions : [];
  const exclusions = Array.isArray(trip.exclusions) ? trip.exclusions : [];
  const heroImage = img || mainImage;

  return (
    <>
      {/* Cinematic Trip Banner */}
      <section className="tn-detail-hero">
        <img
          src={heroImage}
          alt={`${trip.name} — ${trip.destination || "Destination"}`}
          fetchPriority="high"
          referrerPolicy="no-referrer"
          className="tn-detail-hero__img"
          onError={(e) => {
            e.currentTarget.onerror = null;
            if (e.currentTarget.src !== fallbackImg) {
              e.currentTarget.src = fallbackImg;
            }
          }}
        />
        <div className="tn-detail-hero__overlay" aria-hidden="true" />

        <Container className="position-relative" style={{ zIndex: 2 }}>
          <Button
            onClick={() => navigate(-1)}
            size="sm"
            className="btn-tn-glass rounded-pill px-3 py-2 mb-4 d-inline-flex align-items-center gap-2"
          >
            <FaArrowLeft size={12} />
            Back to Trips
          </Button>

          <Row className="align-items-end g-4">
            <Col lg={8}>
              <div className="d-flex flex-wrap align-items-center gap-2 mb-3">
                {trip.destination && (
                  <span className="tn-glass-badge">
                    <FaLocationDot className="text-sky-bright" size={12} />
                    {trip.destination}
                  </span>
                )}
                {trip.rating && (
                  <span className="tn-glass-badge">
                    <FaStar className="text-gold-light" size={12} />
                    {trip.rating} Guest Rating
                  </span>
                )}
                {trip.difficulty && (
                  <span className="tn-glass-badge">
                    <FaSignal className="text-gold-light" size={12} />
                    {trip.difficulty}
                  </span>
                )}
              </div>

              <h1 className="font-display fw-bold display-4 text-white mb-2">
                {trip.name}
              </h1>

              {trip.duration && (
                <p className="text-white-50 fs-5 mb-0 d-inline-flex align-items-center gap-2">
                  <FaClock className="text-sky-bright" size={16} />
                  {trip.duration}
                </p>
              )}
            </Col>

            <Col lg={4} className="text-lg-end">
              <div className="d-inline-block bg-navy bg-opacity-75 border border-light border-opacity-25 rounded-4 px-4 py-3 text-start" style={{ backdropFilter: "blur(10px)" }}>
                <span className="d-block text-white-50 small text-uppercase" style={{ letterSpacing: "0.12em" }}>
                  Starting From
                </span>
                <span className="font-display fw-bold fs-2 text-gold-light">
                  {formatPrice(trip.price)}
                </span>
                <span className="text-white-50 small ms-1">/ person</span>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Main Content */}
      <section className="py-5">
        <Container>
          {/* Interactive Destination Gallery (from trip.gallery) */}
          {gallery.length > 0 && (
            <div className="mb-5">
              <div className="d-flex flex-wrap align-items-baseline justify-content-between gap-2 mb-3">
                <div>
                  <span className="tn-eyebrow d-block mb-1">Destination Gallery</span>
                  <h2 className="font-display fw-bold h4 text-navy mb-0">
                    Explore {trip.destination || trip.name}
                  </h2>
                </div>
                <span className="text-tn-muted small">
                  Click any photo to preview in the banner
                </span>
              </div>
              <Row className="g-3">
                {gallery.map((image, index) => {
                  const isActive = heroImage === image;
                  return (
                    <Col xs={6} md={3} key={`${image}-${index}`}>
                      <button
                        type="button"
                        className={`tn-thumb-btn ${isActive ? "is-active" : ""}`}
                        onClick={() => setImg(image)}
                        aria-label={`View gallery photo ${index + 1} of ${trip.destination || trip.name}`}
                      >
                        <img
                          src={image}
                          alt={`${trip.destination || trip.name} gallery photo ${index + 1}`}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          onError={(e) => {
                            e.currentTarget.onerror = null;
                            if (e.currentTarget.src !== fallbackImg) {
                              e.currentTarget.src = fallbackImg;
                            }
                          }}
                        />
                      </button>
                    </Col>
                  );
                })}
              </Row>
            </div>
          )}

          <Row className="g-4 g-lg-5">
            {/* Left Detail Column */}
            <Col lg={8} className="d-flex flex-column gap-4">
              {/* Quick Facts Strip */}
              <Row className="g-3">
                <Col sm={4}>
                  <div className="bg-white rounded-4 border p-3 h-100 d-flex align-items-center gap-3 shadow-sm">
                    <span className="tn-icon-box flex-shrink-0" style={{ width: 46, height: 46, fontSize: "1.1rem" }}>
                      <FaClock />
                    </span>
                    <div>
                      <span className="d-block text-tn-muted small">Duration</span>
                      <strong className="text-navy">{trip.duration || "Flexible"}</strong>
                    </div>
                  </div>
                </Col>
                <Col sm={4}>
                  <div className="bg-white rounded-4 border p-3 h-100 d-flex align-items-center gap-3 shadow-sm">
                    <span className="tn-icon-box flex-shrink-0" style={{ width: 46, height: 46, fontSize: "1.1rem" }}>
                      <FaLocationDot />
                    </span>
                    <div>
                      <span className="d-block text-tn-muted small">Destination</span>
                      <strong className="text-navy">{trip.destination || "Curated"}</strong>
                    </div>
                  </div>
                </Col>
                <Col sm={4}>
                  <div className="bg-white rounded-4 border p-3 h-100 d-flex align-items-center gap-3 shadow-sm">
                    <span className="tn-icon-box flex-shrink-0" style={{ width: 46, height: 46, fontSize: "1.1rem" }}>
                      <FaCalendarDays />
                    </span>
                    <div>
                      <span className="d-block text-tn-muted small">Best Season</span>
                      <strong className="text-navy">{trip.bestTimeToVisit || "Year-round"}</strong>
                    </div>
                  </div>
                </Col>
              </Row>

              {/* Overview */}
              <Card className="border-0 shadow-sm rounded-4 p-4 p-md-5">
                <span className="tn-eyebrow mb-2">About This Journey</span>
                <h2 className="font-display fw-bold h3 text-navy mb-3">Overview</h2>
                <p className="text-tn-muted mb-0" style={{ lineHeight: 1.85, fontSize: "1.02rem" }}>
                  {trip.overview}
                </p>
              </Card>

              {/* Highlights */}
              {highlights.length > 0 && (
                <Card className="border-0 shadow-sm rounded-4 p-4 p-md-5">
                  <span className="tn-eyebrow mb-2">Signature Experiences</span>
                  <h2 className="font-display fw-bold h3 text-navy mb-4">Trip Highlights</h2>
                  <Row className="g-3">
                    {highlights.map((item, index) => (
                      <Col md={6} key={index}>
                        <div className="d-flex align-items-start gap-3 p-3 rounded-3 bg-tn-light h-100">
                          <FaCircleCheck className="text-sky mt-1 flex-shrink-0" size={18} />
                          <span className="text-navy fw-medium">{item}</span>
                        </div>
                      </Col>
                    ))}
                  </Row>
                </Card>
              )}

              {/* Itinerary */}
              {itinerary.length > 0 && (
                <Card className="border-0 shadow-sm rounded-4 p-4 p-md-5">
                  <span className="tn-eyebrow mb-2">Planned To Perfection</span>
                  <h2 className="font-display fw-bold h3 text-navy mb-4">
                    Day-by-Day Itinerary
                  </h2>
                  <Accordion defaultActiveKey="0" className="tn-accordion">
                    {itinerary.map((day, index) => (
                      <Accordion.Item eventKey={String(index)} key={index}>
                        <Accordion.Header>
                          <Badge
                            bg="dark"
                            className="rounded-pill px-3 py-2 me-3 text-gold-light fw-semibold"
                            style={{ backgroundColor: "var(--tn-navy)" }}
                          >
                            Day {index + 1}
                          </Badge>
                          <span>{day.title}</span>
                        </Accordion.Header>
                        <Accordion.Body className="text-tn-muted" style={{ lineHeight: 1.75 }}>
                          {day.description}
                        </Accordion.Body>
                      </Accordion.Item>
                    ))}
                  </Accordion>
                </Card>
              )}

              {/* Facilities: Inclusions & Exclusions */}
              {(inclusions.length > 0 || exclusions.length > 0) && (
                <Row className="g-4">
                  <Col md={6}>
                    <Card className="border-0 shadow-sm rounded-4 p-4 h-100">
                      <h3 className="font-display fw-bold h5 text-navy mb-3 d-flex align-items-center gap-2">
                        <FaCircleCheck className="text-success" />
                        What's Included
                      </h3>
                      <ul className="list-unstyled d-flex flex-column gap-2 mb-0">
                        {inclusions.map((item, index) => (
                          <li key={index} className="d-flex align-items-start gap-2 text-tn-muted">
                            <FaCircleCheck className="text-success mt-1 flex-shrink-0" size={14} />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </Card>
                  </Col>

                  <Col md={6}>
                    <Card className="border-0 shadow-sm rounded-4 p-4 h-100">
                      <h3 className="font-display fw-bold h5 text-navy mb-3 d-flex align-items-center gap-2">
                        <FaCircleXmark className="text-danger" />
                        Not Included
                      </h3>
                      <ul className="list-unstyled d-flex flex-column gap-2 mb-0">
                        {exclusions.map((item, index) => (
                          <li key={index} className="d-flex align-items-start gap-2 text-tn-muted">
                            <FaCircleXmark className="text-danger opacity-75 mt-1 flex-shrink-0" size={14} />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </Card>
                  </Col>
                </Row>
              )}

              {/* Best Time to Visit */}
              {trip.bestTimeToVisit && (
                <Card
                  className="border-0 rounded-4 p-4 text-white"
                  style={{
                    background: "linear-gradient(135deg, var(--tn-navy) 0%, var(--tn-navy-elevated) 100%)",
                  }}
                >
                  <div className="d-flex align-items-center gap-3">
                    <span className="tn-brand-mark flex-shrink-0" style={{ width: 48, height: 48 }}>
                      <FaCalendarDays size={20} />
                    </span>
                    <div>
                      <span className="tn-eyebrow tn-eyebrow--light d-block mb-1">
                        Seasonal Advice
                      </span>
                      <h3 className="h5 fw-bold mb-1">Best Time to Visit</h3>
                      <p className="text-white-50 mb-0">{trip.bestTimeToVisit}</p>
                    </div>
                  </div>
                </Card>
              )}
            </Col>

            {/* Right Sticky Booking Sidebar */}
            <Col lg={4}>
              <Card
                className="border-0 shadow-lg rounded-4 p-4 sticky-top"
                style={{ top: "100px" }}
              >
                <div className="d-flex justify-content-between align-items-baseline pb-3 mb-3 border-bottom">
                  <div>
                    <span className="text-tn-muted small d-block">Price per traveler</span>
                    <span className="font-display fw-bold fs-2 text-navy">
                      {formatPrice(trip.price)}
                    </span>
                  </div>
                  {trip.rating && (
                    <Badge
                      bg="light"
                      text="dark"
                      className="rounded-pill px-3 py-2 border d-inline-flex align-items-center gap-1"
                    >
                      <FaStar className="text-gold-dark" />
                      {trip.rating}
                    </Badge>
                  )}
                </div>

                <div className="d-flex flex-column gap-2 mb-4 small">
                  <div className="d-flex justify-content-between">
                    <span className="text-tn-muted">Duration</span>
                    <strong className="text-navy">{trip.duration || "—"}</strong>
                  </div>
                  <div className="d-flex justify-content-between">
                    <span className="text-tn-muted">Destination</span>
                    <strong className="text-navy">{trip.destination || "—"}</strong>
                  </div>
                  {trip.difficulty && (
                    <div className="d-flex justify-content-between">
                      <span className="text-tn-muted">Pace / Difficulty</span>
                      <strong className="text-navy">{trip.difficulty}</strong>
                    </div>
                  )}
                </div>

                <div className="d-grid gap-2 mb-4">
                  <Button
                    className="btn-tn-gold rounded-pill py-3 fs-6"
                    onClick={() => navigate(`/Booking/${id}`)}
                  >
                    Book Now
                  </Button>
                  <Button
                    className="btn-tn-navy rounded-pill py-3"
                    variant="dark"
                    onClick={() => {
                      setInquirySent(false);
                      setShowInquiry(true);
                    }}
                  >
                    Inquiry Now
                  </Button>
                </div>

                <div className="d-flex flex-column gap-2 pt-3 border-top small text-tn-muted">
                  <div className="d-flex align-items-center gap-2">
                    <FaShieldHalved className="text-sky flex-shrink-0" />
                    <span>Secure booking & transparent pricing</span>
                  </div>
                  <div className="d-flex align-items-center gap-2">
                    <FaHeadset className="text-sky flex-shrink-0" />
                    <span>24/7 dedicated travel concierge</span>
                  </div>
                </div>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Inquiry Modal */}
      <Modal
        show={showInquiry}
        onHide={() => setShowInquiry(false)}
        centered
        contentClassName="rounded-4 border-0 shadow-lg"
      >
        <Modal.Header closeButton className="border-0 pb-0 px-4 pt-4">
          <Modal.Title className="font-display fw-bold text-navy">
            Trip Inquiry
          </Modal.Title>
        </Modal.Header>
        <Modal.Body className="px-4 pb-4 pt-2">
          <p className="text-tn-muted small mb-4">
            Questions about <strong>{trip.name}</strong>? Leave a note for our
            concierge team and we will respond promptly.
          </p>
          {inquirySent ? (
            <Alert variant="success" className="rounded-3 mb-0">
              <strong className="d-block mb-1">Inquiry received!</strong>
              Our travel specialist will reach out to you shortly.
            </Alert>
          ) : (
            <Form onSubmit={handleInquirySubmit}>
              <Form.Group className="mb-3" controlId="inquiryName">
                <Form.Label className="small fw-semibold text-navy">Full Name</Form.Label>
                <Form.Control className="tn-input" required placeholder="Your name" autoComplete="name" />
              </Form.Group>
              <Form.Group className="mb-3" controlId="inquiryEmail">
                <Form.Label className="small fw-semibold text-navy">Email Address</Form.Label>
                <Form.Control type="email" className="tn-input" required placeholder="you@example.com" autoComplete="email" />
              </Form.Group>
              <Form.Group className="mb-4" controlId="inquiryNote">
                <Form.Label className="small fw-semibold text-navy">Message</Form.Label>
                <Form.Control as="textarea" rows={3} className="tn-input" required placeholder="Tell us your preferred dates or questions..." />
              </Form.Group>
              <Button type="submit" className="btn-tn-gold rounded-pill w-100 py-2">
                Send Inquiry
              </Button>
            </Form>
          )}
        </Modal.Body>
      </Modal>
    </>
  );
};

export default TripsDetails;
