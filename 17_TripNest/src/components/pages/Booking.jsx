import React, { useEffect } from "react";
import { Container, Row, Col, Card, Image } from "react-bootstrap";
import { useState } from "react";
import { useParams } from "react-router-dom";
import { getTripById } from "../api/Trips";

const Booking = () => {
  const { id } = useParams();
  const [trip, setTrip] = useState(null);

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

  if (!trip) return <h4>Loading...</h4>;

  return (
    <>
      <Container>
        <Row>
          <Col lg={6}>
            <Card className="rounded-5">
              <Image
                src={trip.image}
                alt={trip.name}
                className="rounded-5"
                style={{
                  height: "500px",
                  objectFit: "cover",
                }}
              />
            </Card>
          </Col>
          <Col lg={6}>
            <Card className="shadow-lg">
              <form className="d-flex gap-2 p-3">
                <Row>
                  <Col lg={6}>
                    <input type="text" placeholder="Enter Your Name" />
                  </Col>
                  <Col lg={6}  >
                    <input type="Email" placeholder="Enter Your Name" />
                  </Col>
                  <Col lg={6}>
                    <input
                      type="Number"
                      placeholder="Enter Your Mobile Number"
                    />
                  </Col>
                </Row>
              </form>
            </Card>
          </Col>
        </Row>
      </Container>
    </>
  );
};

export default Booking;
