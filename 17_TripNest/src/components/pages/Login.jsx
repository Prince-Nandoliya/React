import { useState } from "react";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
} from "firebase/auth";
import {
  Button,
  Container,
  Row,
  Col,
  Card,
  Form,
  Alert,
  Spinner,
  InputGroup,
} from "react-bootstrap";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { FcGoogle } from "react-icons/fc";
import {
  FaCompass,
  FaEye,
  FaEyeSlash,
  FaShieldHalved,
  FaStar,
} from "react-icons/fa6";
import { auth, GoogleProvider } from "../../config/Firebase";
import authBgImg from "../../assets/images/dest_santorini.jpg";

const formatAuthError = (code) => {
  switch (code) {
    case "auth/invalid-credential":
    case "auth/wrong-password":
    case "auth/user-not-found":
      return "Invalid email or password. Please check your credentials and try again.";
    case "auth/email-already-in-use":
      return "An account with this email already exists. Try logging in instead.";
    case "auth/weak-password":
      return "Password should be at least 6 characters long.";
    case "auth/popup-closed-by-user":
      return "Google sign-in was cancelled before completion.";
    default:
      return "Authentication failed. Please try again.";
  }
};

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();
  const redirectTo = location.state?.from || "/Trips";

  const islogin = searchParams.get("mode") !== "signup";

  const [input, SetInput] = useState({
    Email: "",
    Password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [user, SetUser] = useState("");

  const switchMode = (signup) => {
    setErrorMsg("");
    setSearchParams(signup ? { mode: "signup" } : {}, { replace: true });
  };

  const handlechange = (field, e) => {
    setErrorMsg("");
    SetInput((prev) => ({
      ...prev,
      [field]: e.target.value,
    }));
  };

  const handlesubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");

    try {
      setSubmitting(true);
      let result;

      if (islogin) {
        result = await signInWithEmailAndPassword(
          auth,
          input.Email,
          input.Password
        );
      } else {
        result = await createUserWithEmailAndPassword(
          auth,
          input.Email,
          input.Password
        );
      }

      SetUser(result.user.email);
      navigate(redirectTo);
    } catch (error) {
      setErrorMsg(formatAuthError(error.code));
    } finally {
      setSubmitting(false);
    }
  };

  const handlegooglelogin = async () => {
    setErrorMsg("");
    try {
      setSubmitting(true);
      const result = await signInWithPopup(auth, GoogleProvider);
      SetUser(result.user.email);
      navigate(redirectTo);
    } catch (error) {
      setErrorMsg(formatAuthError(error.code));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="tn-auth-page">
      <img
        src={authBgImg}
        alt="Santorini cliffside villas at golden sunset"
        fetchPriority="high"
        className="tn-auth-page__bg"
      />
      <div className="tn-auth-page__overlay" aria-hidden="true" />

      <Container className="position-relative" style={{ zIndex: 2 }}>
        <Row className="align-items-center justify-content-center g-5">
          {/* Left Editorial Column (desktop) */}
          <Col lg={6} className="d-none d-lg-block text-white pe-lg-5">
            <span className="tn-eyebrow-pill mb-4">
              <FaCompass aria-hidden="true" />
              TripNest Member Access
            </span>
            <h1 className="font-display fw-bold display-4 text-white mb-4 lh-sm">
              Your Next Unforgettable{" "}
              <span className="text-gold-light fst-italic">Escape</span> Awaits
            </h1>
            <p
              className="text-white-50 fs-5 mb-4"
              style={{ maxWidth: "480px", lineHeight: 1.75 }}
            >
              Sign in to manage bookings, view curated itineraries, and reserve
              exclusive journeys with effortless ease.
            </p>
            <div className="d-flex flex-column gap-3 small text-white-50">
              <div className="d-flex align-items-center gap-2">
                <FaStar className="text-gold-light" aria-hidden="true" />
                <span>Handpicked stays rated 4.9/5 by our travelers</span>
              </div>
              <div className="d-flex align-items-center gap-2">
                <FaShieldHalved className="text-sky-bright" aria-hidden="true" />
                <span>Secure authentication powered by Google & Firebase</span>
              </div>
            </div>
          </Col>

          {/* Right Auth Form Card */}
          <Col xs={12} sm={10} md={7} lg={5}>
            <Card className="border-0 shadow-lg rounded-4 overflow-hidden">
              <Card.Body className="p-4 p-md-5">
                <div className="text-center mb-4">
                  <div className="d-inline-flex align-items-center gap-2 mb-3">
                    <span className="tn-brand-mark bg-navy border-0">
                      <FaCompass size={17} />
                    </span>
                    <span className="font-display fw-bold fs-4 text-navy">
                      Trip<span className="text-gold-dark">Nest</span>
                    </span>
                  </div>

                  {/* Mode Switch Tabs */}
                  <div className="bg-tn-light p-1 rounded-pill d-flex mb-4">
                    <button
                      type="button"
                      className={`btn flex-fill rounded-pill py-2 small fw-semibold border-0 ${
                        islogin
                          ? "bg-navy text-white shadow-sm"
                          : "bg-transparent text-tn-muted"
                      }`}
                      onClick={() => switchMode(false)}
                    >
                      Login
                    </button>
                    <button
                      type="button"
                      className={`btn flex-fill rounded-pill py-2 small fw-semibold border-0 ${
                        !islogin
                          ? "bg-navy text-white shadow-sm"
                          : "bg-transparent text-tn-muted"
                      }`}
                      onClick={() => switchMode(true)}
                    >
                      Sign Up
                    </button>
                  </div>

                  <h2 className="font-display fw-bold h3 text-navy mb-1">
                    {islogin ? "Welcome Back" : "Create Account"}
                  </h2>
                  <p className="text-tn-muted small mb-0">
                    {islogin
                      ? "Sign in to continue planning your journey"
                      : "Join TripNest and unlock curated travel"}
                  </p>
                </div>

                {errorMsg && (
                  <Alert variant="danger" className="rounded-3 small py-2" role="alert">
                    {errorMsg}
                  </Alert>
                )}

                <Form onSubmit={handlesubmit}>
                  <Form.Group className="mb-3" controlId="authEmail">
                    <Form.Label className="small fw-semibold text-navy">
                      Email Address
                    </Form.Label>
                    <Form.Control
                      type="email"
                      name="email"
                      placeholder="you@example.com"
                      autoComplete="username"
                      autoCorrect="off"
                      autoCapitalize="none"
                      spellCheck={false}
                      value={input.Email}
                      onChange={(e) => handlechange("Email", e)}
                      required
                      className="tn-input"
                    />
                  </Form.Group>

                  <Form.Group className="mb-4" controlId="authPassword">
                    <Form.Label className="small fw-semibold text-navy">
                      Password
                    </Form.Label>
                    <InputGroup>
                      <Form.Control
                        type={showPassword ? "text" : "password"}
                        name="password"
                        placeholder={
                          islogin ? "Enter your password" : "Minimum 6 characters"
                        }
                        autoComplete={
                          islogin ? "current-password" : "new-password"
                        }
                        value={input.Password}
                        onChange={(e) => handlechange("Password", e)}
                        required
                        minLength={6}
                        className="tn-input border-end-0"
                        style={{ borderTopRightRadius: 0, borderBottomRightRadius: 0 }}
                      />
                      <Button
                        type="button"
                        variant="outline-secondary"
                        aria-label={showPassword ? "Hide password" : "Show password"}
                        aria-pressed={showPassword}
                        onClick={() => setShowPassword((prev) => !prev)}
                        className="bg-white border-start-0"
                        style={{
                          borderColor: "#cbd5e1",
                          borderTopRightRadius: "0.75rem",
                          borderBottomRightRadius: "0.75rem",
                        }}
                      >
                        {showPassword ? (
                          <FaEyeSlash className="text-tn-muted" />
                        ) : (
                          <FaEye className="text-tn-muted" />
                        )}
                      </Button>
                    </InputGroup>
                  </Form.Group>

                  <Button
                    type="submit"
                    disabled={submitting}
                    className="btn-tn-gold w-100 rounded-pill py-3 fw-bold d-inline-flex align-items-center justify-content-center gap-2"
                  >
                    {submitting ? (
                      <>
                        <Spinner animation="border" size="sm" />
                        {islogin ? "Signing in..." : "Creating account..."}
                      </>
                    ) : islogin ? (
                      "Login"
                    ) : (
                      "Create Account"
                    )}
                  </Button>

                  <div className="d-flex align-items-center gap-3 my-3">
                    <hr className="flex-grow-1 m-0" />
                    <span className="text-tn-muted small fw-semibold">OR</span>
                    <hr className="flex-grow-1 m-0" />
                  </div>

                  <Button
                    type="button"
                    variant="outline-dark"
                    disabled={submitting}
                    className="w-100 py-2 rounded-pill fw-semibold d-inline-flex align-items-center justify-content-center gap-2 border-secondary-subtle"
                    onClick={handlegooglelogin}
                  >
                    <FcGoogle size={20} aria-hidden="true" />
                    Continue with Google
                  </Button>
                </Form>

                <p className="text-center small text-tn-muted mt-4 mb-0">
                  {islogin
                    ? "Don't have an account? "
                    : "Already have an account? "}
                  <button
                    type="button"
                    className="btn btn-link p-0 text-navy fw-bold text-decoration-none align-baseline"
                    onClick={() => switchMode(islogin)}
                  >
                    {islogin ? "Sign Up" : "Login"}
                  </button>
                </p>

                {user && (
                  <Alert variant="success" className="mt-3 mb-0 text-center rounded-3 small">
                    Welcome, {user}
                  </Alert>
                )}
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default Login;
