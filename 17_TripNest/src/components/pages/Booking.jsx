import React, { useEffect, useState } from "react";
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
import { getTripById } from "../api/Trips";
const Booking = () => {
  const { id } = useParams();
  const [trip, setTrip] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchtrip = async () => {
      try {
        const data = await getTripById(id);
        setTrip(data);
      } catch (error) {
        console.log(error.message);
      }
    };
    fetchtrip();
  }, [id]);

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

              <Form>
                <Row className="g-3">
                  <Col md={6}>
                    <FloatingLabel controlId="floatingName" label="Your Name">
                      <Form.Control
                        type="text"
                        placeholder="Your Name"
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
                        placeholder="Email Address"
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
                        placeholder="Mobile Number"
                        className="rounded-3"
                      />
                    </FloatingLabel>
                  </Col>

                  <Col md={6}>
                    <FloatingLabel
                      controlId="floatingPersons"
                      label="Number of Persons"
                    >
                      <Form.Control
                        type="number"
                        min="1"
                        placeholder="Number of Persons"
                        className="rounded-3"
                      />
                    </FloatingLabel>
                  </Col>
                  <Col md={6}>
                    <FloatingLabel controlId="floatingPersons" label="Date">
                      <Form.Control
                        type="Date"
                        placeholder="Date"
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
                        placeholder="Grand Total"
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
                        placeholder="request"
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
