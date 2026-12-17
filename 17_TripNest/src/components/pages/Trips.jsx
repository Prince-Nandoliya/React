
import { useEffect, useState } from "react";
import { Container, Row, Col, Card, Button, Spinner } from "react-bootstrap";
import { getAllTrips } from "../api/Trips";
import { useNavigate } from "react-router-dom";

const Trips = () => {
  const navigate = useNavigate();

  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchTrips = async () => {
    try {
      const data = await getAllTrips();
      setTrips(data);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTrips();
  }, []);

  if (loading) {
    return (
      <div className="text-center mt-5">
        <Spinner animation="border" />
      </div>
    );
  }

  if (error) {
    return <h5 className="text-danger text-center mt-5">{error}</h5>;
  }

  return (
    <Container className="mt-4">
      <h2 className="text-center mb-4">Explore Trips</h2>

      <Row xs={1} sm={2} md={3} lg={4} className="g-4">
        {trips.length > 0 ? (
          trips.map((t) => (
            <Col key={t._id}>
              <Card className="shadow-lg rounded-5 h-100">
                <Card.Img className="rounded-5"
                  variant="top"
                  src={t.image}
                  alt={t.name}
                  style={{
                    height: "220px",
                    objectFit: "cover",
                  }}
                />

                <Card.Body className="text-center d-flex flex-column">
                  <Card.Title>{t.name}</Card.Title>

                  <Card.Text>
                    {t.overview}
                  </Card.Text>

                  <h5  style={{ color: "#12304A" }}>
                    ₹{t.price}
                  </h5>

                  <Button
                    variant="outline-primary"
                    className="mt-auto rounded-4"
                    onClick={() => navigate(`/trips/${t._id}`)}
                  >
                    View Details
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          ))
        ) : (
          <h5 className="text-center">No Trips Found</h5>
        )}
      </Row>
    </Container>
  );
};

export default Trips;
