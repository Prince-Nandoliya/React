import React from "react";
import { Container, Spinner } from "react-bootstrap";

const Loading = () => {
  return (
    <Container
      fluid
      className="min-vh-100 d-flex flex-column justify-content-center align-items-center bg-light"
    >
      <h1 className="fw-bold mb-3 text-dark">
        Trip<span className="text-primary">Nest</span> ✈️
      </h1>

      <Spinner
        animation="border"
        variant="primary"
        style={{ width: "3rem", height: "3rem" }}
      />

      <h5 className="mt-4 fw-semibold text-secondary">
        Exploring beautiful destinations...
      </h5>

      <p className="text-muted">Please wait, your journey is loading!</p>
    </Container>
  );
};

export default Loading;
