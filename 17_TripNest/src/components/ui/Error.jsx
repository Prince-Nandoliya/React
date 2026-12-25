import { Container, Row, Col, Button } from "react-bootstrap";
import { useNavigate, useRouteError } from "react-router-dom";
import { FaCompass, FaArrowLeft, FaHouse, FaGlobe } from "react-icons/fa6";

const ErrorPage = () => {
  const navigate = useNavigate();
  const routeError = useRouteError();

  const is404 = !routeError || routeError?.status === 404;

  return (
    <Container
      fluid
      className="min-vh-100 d-flex align-items-center justify-content-center py-5 px-3"
      style={{
        background:
          "radial-gradient(circle at 60% 35%, #1d3254 0%, #0b1628 72%)",
        color: "#ffffff",
      }}
    >
      <Container>
        <Row className="align-items-center justify-content-center g-5">
          <Col lg={6} className="text-center text-lg-start tn-fade-up">
            <div className="d-inline-flex align-items-center gap-2 mb-4">
              <span className="tn-brand-mark">
                <FaCompass size={18} />
              </span>
              <span
                className="font-display fw-bold fs-4 text-white"
                style={{ letterSpacing: "0.06em" }}
              >
                Trip<span className="text-gold-light">Nest</span>
              </span>
            </div>

            <div className="mb-3">
              <span className="tn-eyebrow-pill">
                {is404 ? "404 — Destination Not Found" : "Unexpected Detour"}
              </span>
            </div>

            <h1 className="font-display fw-bold display-3 text-gold-light mb-3">
              {is404 ? "Lost Off the Map?" : "Journey Interrupted"}
            </h1>

            <p
              className="text-white-50 fs-5 mb-4 mx-auto mx-lg-0"
              style={{ maxWidth: "480px", lineHeight: 1.75 }}
            >
              {is404
                ? "Even seasoned travelers occasionally take a scenic detour. The destination you are looking for has moved or no longer exists."
                : routeError?.statusText ||
                  routeError?.message ||
                  "Something unexpected happened while loading this page. Please return home and try again."}
            </p>

            <div className="d-flex gap-3 flex-wrap justify-content-center justify-content-lg-start">
              <Button
                onClick={() => navigate("/")}
                className="btn-tn-gold rounded-pill px-4 py-3 d-inline-flex align-items-center gap-2"
              >
                <FaHouse />
                Back to Home
              </Button>

              <Button
                onClick={() => navigate("/Trips")}
                className="btn-tn-glass rounded-pill px-4 py-3"
              >
                Explore Trips
              </Button>

              <Button
                variant="link"
                className="text-white-50 text-decoration-none px-3 py-3 d-inline-flex align-items-center gap-2"
                onClick={() => navigate(-1)}
              >
                <FaArrowLeft />
                Go Back
              </Button>
            </div>
          </Col>

          <Col lg={5} className="text-center">
            <div className="tn-error-emblem d-flex flex-column align-items-center justify-content-center mx-auto p-4">
              <FaGlobe
                className="text-sky-bright mb-3"
                size={84}
                aria-hidden="true"
                style={{ opacity: 0.9 }}
              />
              <div className="font-display display-2 fw-bold text-gold-light lh-1">
                {is404 ? "404" : "!"}
              </div>
              <p
                className="mt-3 mb-0 small text-uppercase text-white-50"
                style={{ letterSpacing: "0.22em" }}
              >
                Your Next Adventure Awaits
              </p>
            </div>
          </Col>
        </Row>
      </Container>
    </Container>
  );
};

export default ErrorPage;
