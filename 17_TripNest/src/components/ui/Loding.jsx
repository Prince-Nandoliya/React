import { Container } from "react-bootstrap";
import { FaPaperPlane } from "react-icons/fa6";

const Loading = ({ message = "Curating extraordinary journeys..." }) => {
  return (
    <Container
      fluid
      role="status"
      aria-live="polite"
      className="tn-loader-screen d-flex flex-column justify-content-center align-items-center text-center px-3"
    >
      <div className="tn-loader-ring mb-4" aria-hidden="true">
        <FaPaperPlane className="tn-loader-plane" />
      </div>

      <h2
        className="font-display fw-bold mb-2 text-white"
        style={{ letterSpacing: "0.08em" }}
      >
        Trip<span className="text-gold-light">Nest</span>
      </h2>

      <p className="text-white-50 mb-0 small" style={{ letterSpacing: "0.04em" }}>
        {message}
      </p>
      <span className="visually-hidden">Loading content, please wait.</span>
    </Container>
  );
};

export default Loading;
