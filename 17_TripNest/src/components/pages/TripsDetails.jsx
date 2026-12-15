import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getTripById } from "../api/Trips";
import { Card, Container, Row, Col, Image, Badge,ListGroup, ListGroupItem } from "react-bootstrap";

const TripsDetails = () => {
  const { id } = useParams();

  const navigate = useNavigate();

  const [trip, setTrip] = useState(null);
  const [loading, setLoading] = useState(true);

  const [img, setImg] = useState("");

  const getTripsDeatails = async () => {
    try {
      const data = await getTripById(id);
      setTrip(data);
    } catch (error) {
      console.log(error.message);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    getTripsDeatails();
  }, [id]);

  if (!trip) {
    return <h4 className="text-center mt-5">Loading...</h4>;
  }

  return (
    <>
      <Container>
        <Row>
          <Col md={8}>
            <Card className="rounded-5">
              <Image
                src={img || trip.image}
                alt={trip.name}
                className="rounded-5"
                style={{ height: "500px", objectFit: "cover" }}
              ></Image>
            </Card>
          </Col>
          <Col md={4}>
            <Row className="g-2">
              {(trip.images || [trip.image]).map((image, index) => (
                <Col xs={6} key={index}>
                  <Image
                    src={image}
                    alt={trip.name}
                    onClick={() => setImg(image)}
                    className="rounded-4 w-100"
                    style={{
                      height: "244px",
                      objectFit: "cover",
                      cursor: "pointer",
                    }}
                  />
                </Col>
              ))}
            </Row>
          </Col>
        </Row>

        <Row>
          <Col lg={8}>
            <h1>{trip.name}</h1>
            <h1>{trip.destination}</h1>

            <div className="d-flex gap-2">
              <Badge>₹{trip.price} </Badge>
              <Badge bg="secondary">{trip.duration}</Badge>
              <Badge bg="success">{trip.rating}</Badge>
              <Badge bg="warning">{trip.difficulty}</Badge>
            </div>

            <Card className="mt-4 p-4">
              <h4>Overview</h4>
              <h5>{trip.overview}</h5>
            </Card>

            <Card className="mt-4 p-4">
              <h4>Highlights</h4>

              <ListGroup>
                {trip.highlights.map((t)=>{
                  return <ListGroupItem>{t}</ListGroupItem>
                })}
              </ListGroup>
            </Card>
          </Col>
        </Row>
      </Container>
    </>
  );
};

export default TripsDetails;
