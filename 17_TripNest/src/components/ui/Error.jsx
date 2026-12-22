
import React from "react";
import { Container, Row, Col, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

const ErrorPage = () => {
  const navigate = useNavigate();

  return (
    <Container
      fluid
      className="min-vh-100 d-flex align-items-center justify-content-center overflow-hidden"
      style={{
        background: "radial-gradient(circle at 50% 40%, #243653, #080d19 75%)",
        color: "#fff"
      }}
    >
      <Container>
        <Row className="align-items-center justify-content-center">

          {/* Left Content */}
          <Col lg={6} className="text-center text-lg-start">

            <h4
              className="fw-bold mb-5"
              style={{ color: "#d6b36a", letterSpacing: "5px" }}
            >
              ✦ TRIPNEST
            </h4>

            <span
              className="badge rounded-pill px-3 py-2 mb-3"
              style={{
                background: "rgba(214,179,106,0.15)",
                color: "#e4c47e"
              }}
            >
              404 — DESTINATION NOT FOUND
            </span>

            <h1
              className="fw-bold display-1"
              style={{
                color: "#e5c27c",
                textShadow: "0 8px 35px rgba(229,194,124,0.3)"
              }}
            >
              OOPS!
            </h1>

            <h2 className="fw-semibold mb-3">
              You've Lost Your Way.
            </h2>

            <p
              className="text-white-50 mb-4"
              style={{ lineHeight: "2" }}
            >
              Even the best explorers sometimes take a wrong turn.
              The page you're looking for has disappeared
              into the unknown.
            </p>

            <div className="d-flex gap-3 flex-wrap justify-content-center justify-content-lg-start">

              <Button
                onClick={() => navigate("/")}
                className="rounded-pill px-4 py-3 fw-semibold border-0"
                style={{
                  background: "linear-gradient(135deg,#f1d18c,#b68b45)",
                  color: "#101827"
                }}
              >
                ✈ Back to Home
              </Button>

              <Button
                variant="outline-light"
                className="rounded-pill px-4 py-3"
                onClick={() => navigate(-1)}
              >
                Go Back
              </Button>

            </div>

            <p className="small text-white-50 mt-5">
              © 2026 TripNest. Explore Beyond Limits.
            </p>

          </Col>

          {/* Right Illustration */}
          <Col lg={6} className="text-center mt-5 mt-lg-0">

            <div
              className="rounded-circle d-flex align-items-center justify-content-center mx-auto"
              style={{
                width: "min(75vw, 390px)",
                height: "min(75vw, 390px)",
                background: "radial-gradient(circle, #314a6a, #111b2d 65%, #080d19)",
                border: "1px solid rgba(229,194,124,0.4)",
                boxShadow: "0 0 80px rgba(214,179,106,0.15), inset 0 0 50px rgba(214,179,106,0.1)"
              }}
            >
              <div>
                <div
                  style={{
                    fontSize: "120px",
                    filter: "drop-shadow(0 15px 20px rgba(0,0,0,0.5))"
                  }}
                >
                  🌍
                </div>

                <div
                  className="display-4 fw-bold"
                  style={{ color: "#e5c27c" }}
                >
                  404
                </div>

                <div style={{ color: "#c5b48e" }}>
                  Journey Interrupted
                </div>

                <div className="mt-3 fs-2">
                  ✈️
                </div>
              </div>

            </div>

            <p
              className="mt-4 small"
              style={{ color: "#d6b36a", letterSpacing: "3px" }}
            >
              YOUR NEXT ADVENTURE AWAITS
            </p>

          </Col>
        </Row>
      </Container>
    </Container>
  );
};

export default ErrorPage
