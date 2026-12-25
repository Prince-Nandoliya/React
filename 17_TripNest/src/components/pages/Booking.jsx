import React, { useContext, useEffect, useState } from "react";
import {
  Container,
  Row,
  Col,
  Card,
  Image,
  Form,
  Button,
  FloatingLabel,
} from "react-bootstrap";
import { useNavigate, useParams } from "react-router-dom";
import { getTripById, addBooking } from "../api/Trips";
import { authContext } from "../../context/AuthContext";

const Booking = () => {
  const { id } = useParams();
  const [trip, setTrip] = useState(null);

  const { user, Loading } = useContext(authContext);

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [formdata, Setformdata] = useState({
    name: "",
    email: "",
    phone: "",
    Travelers: "1",
    Date: "",
    textarea: "",
  });
  const total = trip ? trip.price * Number(formdata.Travelers) : 0;

  const navigate = useNavigate();

  const handleChange = (feild, e) => {
    Setformdata((Prev) => ({
      ...Prev,
      [feild]: e.target.value,
    }));
  };

  const handlesubmit = async (e) => {
    e.preventDefault();

    if (!user) {
      navigate("/login");
      return;
    }

    try {
      setSubmitting(true);

      const bookingData = {
        userId: user.uid,
        tripId: id,
        name: formdata.name,
        email: formdata.email,
        mobile: formdata.phone,
        persons: Number(formdata.Travelers),
        travelDate: formdata.Date,
        description: formdata.textarea,
      };

      const result = await addBooking(bookingData);

      alert(result.message);

      navigate("/my-bookings");
    } catch (error) {
      alert(error.message);
    } finally {
      setSubmitting(false);
    }

    console.log(formdata);
  };

  useEffect(() => {
    const fetchtrip = async () => {
      try {
        const data = await getTripById(id);
        setTrip(data);
      } catch (error) {
        console.log(error.message);
      } finally {
        setLoading(false);
      }
    };
    fetchtrip();
  }, [id]);

  useEffect(() => {
    if (user) {
      Setformdata((prev) => ({
        ...prev,
        name: user.displayName || "",
        email: user.email || "",
      }));
    }
  }, [user]);

  if (!trip) return <h4 className="text-center mt-5">Loading...</h4>;

  return (
    <Container>
      <Button
        className="mt-3 mb-3 w-15"
        variant="outline-secondary"
        onClick={() => navigate(-1)}
      >
        Back to trips
      </Button>
      <Row className="align-items-center g-4">
        <Col lg={6}>
          <Card className="border-0 shadow-lg rounded-4 overflow-hidden">
            <Image
              src={trip.image}
              alt={trip.name}
              className="w-100"
              style={{
                height: "520px",
                objectFit: "cover",
              }}
            />
          </Card>
        </Col>

        <Col lg={6}>
          <Card className="border-0 shadow-lg rounded-4 p-3 p-md-4">
            <Card.Body>
              <h2 className="fw-bold mb-2 text-center">Book Your Trip</h2>

              <p className="text-muted text-center mb-4">
                Fill in your details to confirm your booking.
              </p>

              <Form onSubmit={handlesubmit}>
                <Row className="g-3">
                  <Col md={6}>
                    <FloatingLabel controlId="floatingName" label="Your Name">
                      <Form.Control
                        type="text"
                        name="name"
                        placeholder="Your Name"
                        value={formdata.name}
                        onChange={(e) => handleChange("name", e)}
                        className="rounded-3"
                      />
                    </FloatingLabel>
                  </Col>

                  <Col md={6}>
                    <FloatingLabel
                      controlId="floatingEmail"
                      label="Email Address"
                    >
                      <Form.Control
                        type="email"
                        name="email"
                        placeholder="Email Address"
                        value={formdata.email}
                        onChange={(e) => handleChange("email", e)}
                        className="rounded-3"
                      />
                    </FloatingLabel>
                  </Col>

                  <Col md={6}>
                    <FloatingLabel
                      controlId="floatingMobile"
                      label="Mobile Number"
                    >
                      <Form.Control
                        type="tel"
                        name="phone"
                        placeholder="Mobile Number"
                        value={formdata.phone}
                        onChange={(e) => handleChange("phone", e)}
                        className="rounded-3"
                      />
                    </FloatingLabel>
                  </Col>

                  <Col md={6}>
                    <FloatingLabel
                      controlId="Travelers"
                      label="Number of Travelers"
                    >
                      <Form.Control
                        type="number"
                        name="Travelers"
                        min="1"
                        placeholder="Number of Travelers"
                        value={formdata.Travelers}
                        onChange={(e) => handleChange("Travelers", e)}
                        className="rounded-3"
                      />
                    </FloatingLabel>
                  </Col>
                  <Col md={6}>
                    <FloatingLabel controlId="floatingPersons" label="Date">
                      <Form.Control
                        type="Date"
                        name="Date"
                        placeholder="Date"
                        value={formdata.Date}
                        onChange={(e) => handleChange("Date", e)}
                        className="rounded-3"
                      />
                    </FloatingLabel>
                  </Col>
                  <Col md={6}>
                    <FloatingLabel
                      controlId="floatingPersons"
                      label="Grand Total"
                    >
                      <Form.Control
                        type="number"
                        name="total"
                        placeholder="Grand Total"
                        value={total}
                        readOnly
                        className="rounded-3"
                      />
                    </FloatingLabel>
                  </Col>
                  <Col>
                    <FloatingLabel
                      controlId="floatingTextarea2"
                      label="request"
                    >
                      <Form.Control
                        as="textarea"
                        name="textarea"
                        placeholder="request"
                        value={formdata.textarea}
                        onChange={(e) => handleChange("textarea", e)}
                        style={{ height: "100px" }}
                      />
                    </FloatingLabel>
                  </Col>

                  <Col md={12} className="mt-4">
                    <Button
                      type="submit"
                      variant="primary"
                      className="w-100 py-3 rounded-3 fw-bold"
                    >
                      Confirm Booking
                    </Button>
                  </Col>
                </Row>
              </Form>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Booking;
