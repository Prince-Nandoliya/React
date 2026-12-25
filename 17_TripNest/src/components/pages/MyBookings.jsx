import React, { useContext, useEffect, useState } from "react";
import {
  Container,
  Row,
  Col,
  Card,
  Button,
  Badge,
  Image,
  Spinner,
} from "react-bootstrap";

import { useNavigate } from "react-router-dom";
import { getMyBookings, cancelBooking } from "../api/Trips";
import { authContext } from "../../context/AuthContext";

const MyBookings = () => {
  const { user, Loading } = useContext(authContext);

  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  // Cancel Booking
  const handleCancel = async (id) => {
    const confirmCancel = window.confirm(
      "Are you sure you want to cancel this booking?"
    );

    if (!confirmCancel) return;

    try {
      const response = await cancelBooking(id, user.uid);

      if (response.success) {
        alert(response.message);

        setBookings((prev) =>
          prev.map((booking) =>
            booking._id === id
              ? { ...booking, status: "Cancelled" }
              : booking
          )
        );
      }
    } catch (error) {
      alert(error.message);
    }
  };

  // Fetch My Bookings
  useEffect(() => {
    const fetchBookings = async () => {
      if (Loading) return;

      if (!user) {
        navigate("/login");
        return;
      }

      try {
        const response = await getMyBookings(user.uid);

        console.log("My Bookings:", response);

        if (response.success) {
          setBookings(response.data || []);
        }
      } catch (error) {
        console.log(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, [user, Loading, navigate]);

  // Loading
  if (Loading || loading) {
    return (
      <Container className="text-center py-5">
        <Spinner animation="border" variant="primary" />
        <p className="mt-3 text-muted">Loading Bookings...</p>
      </Container>
    );
  }

  return (
    <Container className="py-5">

      {/* Page Heading */}
      <div className="text-center mb-5">
        <h1 className="fw-bold">My Bookings</h1>

        <p className="text-muted">
          Manage and view all your travel bookings.
        </p>
      </div>

      {bookings.length === 0 ? (

        /* Empty Bookings */
        <Card className="border-0 shadow-sm text-center p-5 rounded-4">
          <h3 className="fw-bold">No Bookings Found!</h3>

          <p className="text-muted">
            You haven't booked any trips yet.
          </p>

          <Button
            variant="primary"
            className="mx-auto"
            onClick={() => navigate("/trips")}
          >
            Explore Trips
          </Button>
        </Card>

      ) : (

        <>
          {/* Total Bookings */}
          <h5 className="mb-4">
            Total Bookings: {bookings.length}
          </h5>

          {/* Booking Cards */}
          <Row className="g-4">

            {bookings.map((booking) => (

              <Col lg={4} md={6} key={booking._id}>

                <Card className="border-0 shadow rounded-4 overflow-hidden h-100">

                  {/* Trip Image */}
                  <Image
                    src={booking.tripId?.image}
                    alt={booking.tripId?.name || "Trip"}
                    className="w-100"
                    style={{
                      height: "230px",
                      objectFit: "cover",
                    }}
                  />

                  <Card.Body className="p-4">

                    {/* Status and Booking ID */}
                    <div className="d-flex justify-content-between align-items-center mb-3">

                      <Badge
                        bg={
                          booking.status === "Cancelled"
                            ? "danger"
                            : booking.status === "Confirmed"
                            ? "success"
                            : "warning"
                        }
                      >
                        {booking.status || "Pending"}
                      </Badge>

                      <small className="text-muted">
                        #{booking._id?.slice(-6)}
                      </small>

                    </div>

                    {/* Trip Name */}
                    <h5 className="fw-bold mb-1">
                      {booking.tripId?.name || "Trip"}
                    </h5>

                    <p className="text-muted mb-3">
                      {booking.tripId?.destination || ""}
                    </p>

                    <hr />

                    {/* Booking Details */}
                    <h6 className="fw-bold mb-3">
                      Booking Details
                    </h6>

                    <p className="mb-2">
                      <strong>Name:</strong> {booking.name}
                    </p>

                    <p className="mb-2">
                      <strong>Email:</strong> {booking.email}
                    </p>

                    <p className="mb-2">
                      <strong>Mobile:</strong> {booking.mobile}
                    </p>

                    <p className="mb-2">
                      <strong>Travel Date:</strong>{" "}
                      {booking.travelDate
                        ? new Date(
                            booking.travelDate
                          ).toLocaleDateString()
                        : "N/A"}
                    </p>

                    <p className="mb-2">
                      <strong>Travelers:</strong> {booking.persons}
                    </p>

                    <hr />

                    {/* Total Price */}
                    <div className="mb-3">
                      <small className="text-muted">
                        Total Amount
                      </small>

                      <h4 className="text-primary fw-bold mb-0">
                        ₹{booking.totalPrice || 0}
                      </h4>
                    </div>

                    {/* Buttons */}
                    <div className="d-flex gap-2">

                      <Button
                        variant="outline-primary"
                        className="w-50"
                        size="sm"
                        onClick={() =>
                          navigate(
                            `/trips/${booking.tripId?._id}`
                          )
                        }
                        disabled={!booking.tripId?._id}
                      >
                        View Trip
                      </Button>

                      <Button
                        variant="outline-danger"
                        className="w-50"
                        size="sm"
                        disabled={
                          booking.status === "Cancelled"
                        }
                        onClick={() =>
                          handleCancel(booking._id)
                        }
                      >
                        {booking.status === "Cancelled"
                          ? "Cancelled"
                          : "Cancel Booking"}
                      </Button>

                    </div>

                  </Card.Body>
                </Card>

              </Col>

            ))}

          </Row>
        </>

      )}

    </Container>
  );
};

export default MyBookings;
