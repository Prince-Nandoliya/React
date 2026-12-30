import { useContext, useEffect, useState } from "react";
import {
  Container,
  Row,
  Col,
  Card,
  Button,
  Badge,
  Alert,
  Modal,
} from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import {
  FaSuitcaseRolling,
  FaLocationDot,
  FaCalendarDays,
  FaUsers,
  FaPhone,
  FaEnvelope,
  FaCompass,
} from "react-icons/fa6";
import { getMyBookings, cancelBooking } from "../api/Trips";
import { authContext } from "../../context/AuthContext";
import Loading from "../ui/Loding";
import fallbackImg from "../../assets/images/trip-fallback.svg";

const formatPrice = (price) => {
  const num = Number(price || 0);
  return `₹${num.toLocaleString("en-IN")}`;
};

const MyBookings = () => {
  const { user, loading: authLoading } = useContext(authContext);
  const navigate = useNavigate();

  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [feedback, setFeedback] = useState({ type: "", text: "" });
  const [cancelTarget, setCancelTarget] = useState(null);
  const [cancelling, setCancelling] = useState(false);

  const confirmCancelBooking = async () => {
    if (!cancelTarget) return;

    try {
      setCancelling(true);
      const response = await cancelBooking(cancelTarget._id, user.uid);

      if (response.success) {
        setFeedback({
          type: "success",
          text: response.message || "Booking cancelled successfully.",
        });
        setBookings((prev) =>
          prev.map((booking) =>
            booking._id === cancelTarget._id
              ? { ...booking, status: "Cancelled" }
              : booking
          )
        );
      }
    } catch (error) {
      setFeedback({
        type: "danger",
        text: error.message || "Could not cancel this booking.",
      });
    } finally {
      setCancelling(false);
      setCancelTarget(null);
    }
  };

  useEffect(() => {
    const fetchBookings = async () => {
      if (authLoading) return;

      if (!user) {
        navigate("/login");
        return;
      }

      try {
        const response = await getMyBookings(user.uid);
        if (response.success) {
          setBookings(response.data || []);
        }
      } catch (error) {
        setFeedback({
          type: "danger",
          text: error.message || "Failed to fetch your bookings.",
        });
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, [user, authLoading, navigate]);

  if (authLoading || loading) {
    return <Loading message="Loading your travel itineraries..." />;
  }

  const activeCount = bookings.filter((b) => b.status !== "Cancelled").length;
  const cancelledCount = bookings.filter((b) => b.status === "Cancelled").length;

  return (
    <>
      <section className="tn-page-hero">
        <Container>
          <span className="tn-eyebrow tn-eyebrow--light d-inline-flex mb-2">
            <FaSuitcaseRolling aria-hidden="true" />
            Traveler Dashboard
          </span>
          <h1 className="font-display fw-bold display-4 text-white mb-2">
            My Bookings
          </h1>
          <p className="text-white-50 mb-0">
            Review upcoming escapes, reservation details, and trip statuses.
          </p>
        </Container>
      </section>

      <section className="py-5">
        <Container>
          {feedback.text && (
            <Alert
              variant={feedback.type}
              dismissible
              onClose={() => setFeedback({ type: "", text: "" })}
              className="rounded-3 mb-4"
            >
              {feedback.text}
            </Alert>
          )}

          {bookings.length === 0 ? (
            <Card className="border-0 shadow-sm text-center p-5 rounded-4">
              <FaCompass
                size={48}
                className="text-sky mx-auto mb-3"
                aria-hidden="true"
              />
              <h2 className="font-display fw-bold text-navy mb-2">
                No Bookings Yet
              </h2>
              <p className="text-tn-muted mb-4">
                Your passport to unforgettable luxury journeys is waiting.
              </p>
              <div>
                <Button
                  className="btn-tn-gold rounded-pill px-5 py-3"
                  onClick={() => navigate("/Trips")}
                >
                  Explore Trips
                </Button>
              </div>
            </Card>
          ) : (
            <>
              {/* Stats Bar */}
              <Row className="g-3 mb-4">
                <Col sm={4}>
                  <div className="bg-white rounded-4 border p-3 text-center shadow-sm">
                    <span className="text-tn-muted small d-block">Total Bookings</span>
                    <span className="font-display fw-bold fs-3 text-navy">
                      {bookings.length}
                    </span>
                  </div>
                </Col>
                <Col sm={4}>
                  <div className="bg-white rounded-4 border p-3 text-center shadow-sm">
                    <span className="text-tn-muted small d-block">Active Trips</span>
                    <span className="font-display fw-bold fs-3 text-success">
                      {activeCount}
                    </span>
                  </div>
                </Col>
                <Col sm={4}>
                  <div className="bg-white rounded-4 border p-3 text-center shadow-sm">
                    <span className="text-tn-muted small d-block">Cancelled</span>
                    <span className="font-display fw-bold fs-3 text-danger">
                      {cancelledCount}
                    </span>
                  </div>
                </Col>
              </Row>

              <Row className="g-4">
                {bookings.map((booking) => (
                  <Col lg={4} md={6} key={booking._id}>
                    <Card className="border-0 shadow-sm rounded-4 overflow-hidden h-100">
                      <div style={{ aspectRatio: "16 / 10", overflow: "hidden" }}>
                        <img
                          src={
                            Array.isArray(booking.tripId?.images) &&
                            booking.tripId.images[0]
                              ? booking.tripId.images[0]
                              : fallbackImg
                          }
                          alt={booking.tripId?.name || "Trip"}
                          loading="lazy"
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

                      <Card.Body className="p-4 d-flex flex-column">
                        <div className="d-flex justify-content-between align-items-center mb-3">
                          <Badge
                            pill
                            bg={
                              booking.status === "Cancelled"
                                ? "danger"
                                : booking.status === "Confirmed"
                                ? "success"
                                : "warning"
                            }
                            text={
                              booking.status !== "Cancelled" &&
                              booking.status !== "Confirmed"
                                ? "dark"
                                : undefined
                            }
                            className="px-3 py-2"
                          >
                            {booking.status || "Pending"}
                          </Badge>
                          <small className="text-tn-muted fw-semibold">
                            #{booking._id?.slice(-6).toUpperCase()}
                          </small>
                        </div>

                        <h3 className="font-display fw-bold h5 text-navy mb-1">
                          {booking.tripId?.name || "Curated Trip"}
                        </h3>
                        {booking.tripId?.destination && (
                          <p className="text-tn-muted small mb-3 d-inline-flex align-items-center gap-1">
                            <FaLocationDot className="text-sky" aria-hidden="true" />
                            {booking.tripId.destination}
                          </p>
                        )}

                        <div className="bg-tn-light rounded-3 p-3 small d-flex flex-column gap-2 mb-3">
                          <div className="d-flex align-items-center gap-2 text-navy">
                            <FaCalendarDays className="text-sky flex-shrink-0" />
                            <span>
                              {booking.travelDate
                                ? new Date(booking.travelDate).toLocaleDateString("en-IN", {
                                    day: "numeric",
                                    month: "short",
                                    year: "numeric",
                                  })
                                : "Date TBD"}
                            </span>
                          </div>
                          <div className="d-flex align-items-center gap-2 text-navy">
                            <FaUsers className="text-sky flex-shrink-0" />
                            <span>
                              {booking.persons}{" "}
                              {Number(booking.persons) === 1 ? "Traveler" : "Travelers"} ·{" "}
                              {booking.name}
                            </span>
                          </div>
                          <div className="d-flex align-items-center gap-2 text-tn-muted">
                            <FaEnvelope className="text-sky flex-shrink-0" />
                            <span className="text-truncate">{booking.email}</span>
                          </div>
                          <div className="d-flex align-items-center gap-2 text-tn-muted">
                            <FaPhone className="text-sky flex-shrink-0" />
                            <span>{booking.mobile}</span>
                          </div>
                        </div>

                        <div className="mt-auto">
                          <div className="d-flex justify-content-between align-items-baseline mb-3 pt-2 border-top">
                            <span className="text-tn-muted small">Total Amount</span>
                            <span className="font-display fw-bold fs-4 text-navy">
                              {formatPrice(booking.totalPrice)}
                            </span>
                          </div>

                          <div className="d-flex gap-2">
                            <Button
                              size="sm"
                              className="btn-tn-navy rounded-pill w-50 py-2"
                              onClick={() => navigate(`/trips/${booking.tripId?._id}`)}
                              disabled={!booking.tripId?._id}
                            >
                              View Trip
                            </Button>
                            <Button
                              variant="outline-danger"
                              size="sm"
                              className="rounded-pill w-50 py-2"
                              disabled={booking.status === "Cancelled"}
                              onClick={() => setCancelTarget(booking)}
                            >
                              {booking.status === "Cancelled" ? "Cancelled" : "Cancel"}
                            </Button>
                          </div>
                        </div>
                      </Card.Body>
                    </Card>
                  </Col>
                ))}
              </Row>
            </>
          )}
        </Container>
      </section>

      {/* Cancel Confirmation Modal */}
      <Modal
        show={Boolean(cancelTarget)}
        onHide={() => !cancelling && setCancelTarget(null)}
        centered
        contentClassName="rounded-4 border-0 shadow-lg"
      >
        <Modal.Header closeButton className="border-0 px-4 pt-4 pb-0">
          <Modal.Title className="font-display fw-bold text-navy">
            Cancel Booking?
          </Modal.Title>
        </Modal.Header>
        <Modal.Body className="px-4 pt-2 pb-4">
          <p className="text-tn-muted mb-4">
            Are you sure you want to cancel your reservation for{" "}
            <strong className="text-navy">
              {cancelTarget?.tripId?.name || "this trip"}
            </strong>
            ? This action cannot be undone.
          </p>
          <div className="d-flex gap-2 justify-content-end">
            <Button
              variant="outline-secondary"
              className="rounded-pill px-4"
              onClick={() => setCancelTarget(null)}
              disabled={cancelling}
            >
              Keep Booking
            </Button>
            <Button
              variant="danger"
              className="rounded-pill px-4"
              onClick={confirmCancelBooking}
              disabled={cancelling}
            >
              {cancelling ? "Cancelling..." : "Confirm Cancel"}
            </Button>
          </div>
        </Modal.Body>
      </Modal>
    </>
  );
};

export default MyBookings;
