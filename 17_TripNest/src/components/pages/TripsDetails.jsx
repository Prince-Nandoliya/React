import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getTripById } from "../api/Trips";
import {
  Card,
  Container,
  Row,
  Col,
  Image,
  Badge,
  ListGroup,
  ListGroupItem,
  Accordion,
  Button,
} from "react-bootstrap";

import { GiCheckMark } from "react-icons/gi";
import { RxCross1 } from "react-icons/rx";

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
    return <h4 className="text-center mt-5">No Trip Found</h4>;
  }

  return (
    <>
      <Container>
        <Button
          className=" mt-3 mb-3 w-15"
          variant="outline-secondary"
          onClick={() => navigate(-1)}
        >
          Back to trips
        </Button>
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

            <Card className="mt-4 p-4 shadow-lg rounded-5">
              <h4 style={{ color: "#12304A" }}>Overview</h4>
              <h5>{trip.overview}</h5>
            </Card>

            <Card className="mt-4 p-4 shadow-lg rounded-5">
              <h4 style={{ color: "#12304A" }}>Highlights</h4>

              <ListGroup>
                {trip.highlights.map((t, index) => {
                  return <ListGroupItem key={index}>{t}</ListGroupItem>;
                })}
              </ListGroup>
            </Card>

            <Card className="mt-4 p-4 shadow-lg rounded-5">
              <h4 style={{ color: "#12304A" }}>itinerary</h4>

              <Accordion flush>
                {trip.itinerary.map((t, index) => {
                  return (
                    <Accordion.Item eventKey={index} key={index}>
                      <Accordion.Header>
                        Day-{index + 1} - {t.title}
                      </Accordion.Header>
                      <Accordion.Body>{t.description}</Accordion.Body>
                    </Accordion.Item>
                  );
                })}
              </Accordion>
            </Card>
            <Row className="mt-3 p-4">
              <Col lg={6}>
                <Card>
                  <h6>
                    {" "}
                    <GiCheckMark color="green" size={20} />
                    inclusions
                  </h6>
                  <ListGroup className="shadow-lg rounded-5">
                    {trip.inclusions.map((t, index) => {
                      return <ListGroup.Item key={index}>{t}</ListGroup.Item>;
                    })}
                  </ListGroup>
                </Card>
              </Col>
              <Col lg={6}>
                <Card>
                  <h6>
                    {" "}
                    <RxCross1 color="red" size={20} />
                    exclusions
                  </h6>
                  <ListGroup className="shadow-lg rounded-5">
                    {trip.exclusions.map((t, index) => {
                      return <ListGroup.Item key={index}>{t}</ListGroup.Item>;
                    })}
                  </ListGroup>
                </Card>
              </Col>
            </Row>

            <Card className="mt-3 p-3 shadow-lg rounded-5">
              <h5 style={{ color: "#12304A" }}>Best time to visit</h5>
              <h6>{trip.bestTimeToVisit}</h6>
            </Card>
          </Col>

          <Col lg={4}>
            <Card
              className="mt-4 p-4 shadow-lg sticky-top rounded-5"
              style={{ top: "80px" }}
            >
              <h3 style={{ color: "#12304A" }}>₹{trip.price}</h3>

              <h4>{trip.duration}</h4>
              <div className="d-grid gap-2">
                <Button
                  variant="outline-success"
                  onClick={() => navigate(`/Booking/${id}`)}
                >
                  Book Now
                </Button>
                <Button variant="outline-primary">Inquiry Now</Button>
              </div>
            </Card>
          </Col>
        </Row>
      </Container>
    </>
  );
};

export default TripsDetails;
