import { useContext, useEffect, useState } from "react";
import {
  Container,
  Row,
  Col,
  Card,
  Form,
  Button,
  Alert,
  Spinner,
} from "react-bootstrap";
import { useNavigate, useParams } from "react-router-dom";
import {
  FaArrowLeft,
  FaLocationDot,
  FaClock,
  FaShieldHalved,
  FaHeadset,
  FaCheck,
  FaMinus,
  FaPlus,
} from "react-icons/fa6";
import { getTripById, addBooking } from "../api/Trips";
import { authContext } from "../../context/AuthContext";
import Loading from "../ui/Loding";
import fallbackImg from "../../assets/images/trip-fallback.svg";

const formatPrice = (price) => {
  const num = Number(price);
  if (Number.isNaN(num)) return price;
  return `₹${num.toLocaleString("en-IN")}`;
};

const Booking = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, loading: authLoading } = useContext(authContext);

  const [trip, setTrip] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [feedback, setFeedback] = useState({ variant: "success", text: "" });

  const [formdata, Setformdata] = useState({
    name: null,
    email: null,
    phone: "",
    Travelers: "1",
    Date: "",
    textarea: "",
  });

  const nameValue = formdata.name ?? user?.displayName ?? "";
  const emailValue = formdata.email ?? user?.email ?? "";
  const travelersCount = Math.max(1, Number(formdata.Travelers) || 1);
  const total = trip ? Number(trip.price || 0) * travelersCount : 0;

  const handleChange = (field, e) => {
    Setformdata((prev) => ({
      ...prev,
      [field]: e.target.value,
    }));
  };

  const adjustTravelers = (delta) => {
    Setformdata((prev) => {
      const next = Math.min(20, Math.max(1, (Number(prev.Travelers) || 1) + delta));
      return { ...prev, Travelers: String(next) };
    });
  };

  const handlesubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    setFeedback({ variant: "success", text: "" });

    if (!user) {
      navigate("/login", { state: { from: `/Booking/${id}` } });
      return;
    }

    try {
      setSubmitting(true);

      const bookingData = {
        userId: user.uid,
        tripId: id,
        name: nameValue.trim(),
        email: emailValue.trim().toLowerCase(),
        mobile: formdata.phone.trim(),
        persons: Number(formdata.Travelers),
        travelDate: formdata.Date,
        description: formdata.textarea.trim(),
      };

      await addBooking(bookingData);
      setFeedback({
        variant: "success",
        text: "Your booking has been confirmed successfully!",
      });

      setTimeout(() => {
        navigate("/my-bookings");
      }, 1800);
    } catch (error) {
      setErrorMsg(error.message || "Could not complete your booking. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  useEffect(() => {
    let active = true;
    const fetchtrip = async () => {
      try {
        const data = await getTripById(id);
        if (active) setTrip(data);
      } catch (error) {
        if (active) setErrorMsg(error.message || "Unable to load trip details.");
      } finally {
        if (active) setLoading(false);
      }
    };
    fetchtrip();
    return () => {
      active = false;
    };
  }, [id]);

  if (loading || authLoading) {
    return <Loading message="Preparing your reservation details..." />;
  }

  if (!trip) {
    return (
      <section className="tn-page-hero min-vh-100 d-flex align-items-center">
        <Container className="text-center py-5">
          <h2 className="font-display fw-bold text-white mb-3">
            Trip Unavailable
          </h2>
          <p className="text-white-50 mb-4">
            {errorMsg || "We couldn't find the trip you're trying to book."}
          </p>
          <Button
            className="btn-tn-gold rounded-pill px-4 py-2"
            onClick={() => navigate("/Trips")}
          >
            Explore Trips
          </Button>
        </Container>
      </section>
    );
  }

  return (
    <>
      <section className="tn-page-hero">
        <Container>
          <Button
            onClick={() => navigate(-1)}
            size="sm"
            className="btn-tn-glass rounded-pill px-3 py-2 mb-3 d-inline-flex align-items-center gap-2"
          >
            <FaArrowLeft size={12} />
            Back
          </Button>
          <span className="tn-eyebrow tn-eyebrow--light d-block mb-2">
            Reserve Your Escape
          </span>
          <h1 className="font-display fw-bold display-5 text-white mb-2">
            Complete Your Booking
          </h1>
          <p className="text-white-50 mb-0">
            Just a few details away from your journey to{" "}
            <span className="text-gold-light fw-semibold">{trip.name}</span>.
          </p>
        </Container>
      </section>

      <section className="py-5">
        <Container>
          <Row className="g-4 g-lg-5 align-items-start">
            {/* Left Column: Booking Form */}
            <Col lg={7}>
              <Card className="border-0 shadow-sm rounded-4 p-4 p-md-5">
                <h2 className="font-display fw-bold h4 text-navy mb-1">
                  Traveler Details
                </h2>
                <p className="text-tn-muted small mb-4">
                  Enter your contact information to confirm this reservation.
                </p>

                {errorMsg && (
                  <Alert variant="danger" className="rounded-3" role="alert">
                    {errorMsg}
                  </Alert>
                )}

                {feedback.text && (
                  <Alert
                    variant={feedback.variant}
                    className="rounded-3 d-flex align-items-center gap-2"
                    role="status"
                  >
                    <FaCheck />
                    <span>{feedback.text}</span>
                  </Alert>
                )}

                <Form onSubmit={handlesubmit}>
                  <Row className="g-3">
                    <Col md={6}>
                      <Form.Group controlId="bookingName">
                        <Form.Label className="small fw-semibold text-navy">
                          Full Name <span className="text-danger">*</span>
                        </Form.Label>
                        <Form.Control
                          type="text"
                          name="name"
                          required
                          autoComplete="name"
                          placeholder="Your full name"
                          value={nameValue}
                          onChange={(e) => handleChange("name", e)}
                          className="tn-input"
                        />
                        <div className="tn-error-text">
                          Please enter your full name.
                        </div>
                      </Form.Group>
                    </Col>

                    <Col md={6}>
                      <Form.Group controlId="bookingEmail">
                        <Form.Label className="small fw-semibold text-navy">
                          Email Address <span className="text-danger">*</span>
                        </Form.Label>
                        <Form.Control
                          type="email"
                          name="email"
                          required
                          autoComplete="email"
                          autoCorrect="off"
                          autoCapitalize="none"
                          spellCheck={false}
                          placeholder="you@example.com"
                          value={emailValue}
                          onChange={(e) => handleChange("email", e)}
                          className="tn-input"
                        />
                        <div className="tn-error-text">
                          Enter an email address in the format you@example.com.
                        </div>
                      </Form.Group>
                    </Col>

                    <Col md={6}>
                      <Form.Group controlId="bookingMobile">
                        <Form.Label className="small fw-semibold text-navy">
                          Mobile Number <span className="text-danger">*</span>
                        </Form.Label>
                        <Form.Control
                          type="tel"
                          name="phone"
                          required
                          autoComplete="tel"
                          placeholder="+91 98765 43210"
                          value={formdata.phone}
                          onChange={(e) => handleChange("phone", e)}
                          className="tn-input"
                        />
                        <div className="tn-error-text">
                          Please provide a valid mobile number.
                        </div>
                      </Form.Group>
                    </Col>

                    <Col md={6}>
                      <Form.Group controlId="bookingDate">
                        <Form.Label className="small fw-semibold text-navy">
                          Preferred Travel Date <span className="text-danger">*</span>
                        </Form.Label>
                        <Form.Control
                          type="date"
                          name="Date"
                          required
                          min={new Date().toISOString().split("T")[0]}
                          value={formdata.Date}
                          onChange={(e) => handleChange("Date", e)}
                          className="tn-input"
                        />
                        <div className="tn-error-text">
                          Please select your preferred departure date.
                        </div>
                      </Form.Group>
                    </Col>

                    <Col md={12}>
                      <Form.Group controlId="bookingTravelers">
                        <Form.Label className="small fw-semibold text-navy">
                          Number of Persons <span className="text-danger">*</span>
                        </Form.Label>
                        <div className="d-flex align-items-center gap-2">
                          <Button
                            type="button"
                            variant="outline-secondary"
                            className="rounded-3 d-flex align-items-center justify-content-center"
                            style={{ width: 48, height: 48 }}
                            onClick={() => adjustTravelers(-1)}
                            disabled={travelersCount <= 1}
                            aria-label="Decrease number of travelers"
                          >
                            <FaMinus size={12} />
                          </Button>
                          <Form.Control
                            type="number"
                            name="Travelers"
                            min="1"
                            max="20"
                            required
                            value={formdata.Travelers}
                            onChange={(e) => handleChange("Travelers", e)}
                            className="tn-input text-center fw-bold"
                            style={{ maxWidth: 120 }}
                          />
                          <Button
                            type="button"
                            variant="outline-secondary"
                            className="rounded-3 d-flex align-items-center justify-content-center"
                            style={{ width: 48, height: 48 }}
                            onClick={() => adjustTravelers(1)}
                            disabled={travelersCount >= 20}
                            aria-label="Increase number of travelers"
                          >
                            <FaPlus size={12} />
                          </Button>
                          <span className="text-tn-muted small ms-2">
                            {formatPrice(trip.price)} per person
                          </span>
                        </div>
                      </Form.Group>
                    </Col>

                    <Col md={12}>
                      <Form.Group controlId="bookingRequests">
                        <Form.Label className="small fw-semibold text-navy">
                          Special Requests{" "}
                          <span className="text-tn-muted fw-normal">(Optional)</span>
                        </Form.Label>
                        <Form.Control
                          as="textarea"
                          rows={3}
                          name="textarea"
                          placeholder="Dietary preferences, celebration notes, airport transfers..."
                          value={formdata.textarea}
                          onChange={(e) => handleChange("textarea", e)}
                          className="tn-input"
                        />
                      </Form.Group>
                    </Col>

                    <Col md={12} className="pt-2">
                      <Button
                        type="submit"
                        disabled={submitting || Boolean(feedback.text)}
                        className="btn-tn-gold w-100 rounded-pill py-3 fs-6 d-inline-flex align-items-center justify-content-center gap-2"
                      >
                        {submitting ? (
                          <>
                            <Spinner animation="border" size="sm" />
                            Confirming Reservation...
                          </>
                        ) : (
                          `Confirm Booking — ${formatPrice(total)}`
                        )}
                      </Button>
                    </Col>
                  </Row>
                </Form>
              </Card>
            </Col>

            {/* Right Column: Sticky Booking Summary */}
            <Col lg={5}>
              <Card
                className="border-0 shadow-lg rounded-4 overflow-hidden sticky-top"
                style={{ top: "100px" }}
              >
                <div style={{ aspectRatio: "16 / 10", overflow: "hidden" }}>
                  <img
                    src={
                      Array.isArray(trip.images) && trip.images[0]
                        ? trip.images[0]
                        : fallbackImg
                    }
                    alt={trip.name}
                    referrerPolicy="no-referrer"
                    className="w-100 h-100 object-fit-cover"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      if (e.currentTarget.src !== fallbackImg) {
                        e.currentTarget.src = fallbackImg;
                      }
                    }}
                  />
                </div>

                <Card.Body className="p-4">
                  <span className="tn-eyebrow mb-1">Booking Summary</span>
                  <h3 className="font-display fw-bold h4 text-navy mb-2">
                    {trip.name}
                  </h3>

                  <div className="d-flex flex-wrap gap-3 small text-tn-muted mb-4">
                    {trip.destination && (
                      <span className="d-inline-flex align-items-center gap-1">
                        <FaLocationDot className="text-sky" aria-hidden="true" />
                        {trip.destination}
                      </span>
                    )}
                    {trip.duration && (
                      <span className="d-inline-flex align-items-center gap-1">
                        <FaClock className="text-sky" aria-hidden="true" />
                        {trip.duration}
                      </span>
                    )}
                  </div>

                  <div className="border-top border-bottom py-3 d-flex flex-column gap-2 small">
                    <div className="d-flex justify-content-between">
                      <span className="text-tn-muted">
                        {formatPrice(trip.price)} × {travelersCount}{" "}
                        {travelersCount === 1 ? "traveler" : "travelers"}
                      </span>
                      <strong className="text-navy">{formatPrice(total)}</strong>
                    </div>
                    <div className="d-flex justify-content-between">
                      <span className="text-tn-muted">Preferred Date</span>
                      <strong className="text-navy">
                        {formdata.Date || "Not selected"}
                      </strong>
                    </div>
                    <div className="d-flex justify-content-between">
                      <span className="text-tn-muted">Concierge & Planning</span>
                      <strong className="text-success">Complimentary</strong>
                    </div>
                  </div>

                  <div className="d-flex justify-content-between align-items-baseline py-3">
                    <span className="fw-bold text-navy">Grand Total</span>
                    <span className="font-display fw-bold fs-2 text-navy">
                      {formatPrice(total)}
                    </span>
                  </div>

                  <div className="bg-tn-light rounded-3 p-3 d-flex flex-column gap-2 small text-tn-muted">
                    <div className="d-flex align-items-center gap-2">
                      <FaShieldHalved className="text-sky flex-shrink-0" />
                      <span>Protected reservation via your TripNest account</span>
                    </div>
                    <div className="d-flex align-items-center gap-2">
                      <FaHeadset className="text-sky flex-shrink-0" />
                      <span>24/7 assistance for date changes & requests</span>
                    </div>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>
    </>
  );
};

export default Booking;
