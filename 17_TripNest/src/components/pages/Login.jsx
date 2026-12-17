import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
} from "firebase/auth";

import React, { useState } from "react";

import {
  Button,
  Container,
  Row,
  Col,
  Card,
  Form,
  InputGroup,
} from "react-bootstrap";

import { auth, GoogleProvider } from "../../config/Firebase";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();

  const [input, SetInput] = useState({
    Email: "",
    Password: "",
  });

  const [islogin, SetIslogin] = useState(true);
  const [user, SetUser] = useState("");

  const handlechange = (field, e) => {
    SetInput((prev) => ({
      ...prev,
      [field]: e.target.value,
    }));
  };

  const handlesubmit = async (e) => {
    e.preventDefault();

    try {
      let result;

      if (islogin) {
        result = await signInWithEmailAndPassword(
          auth,
          input.Email,
          input.Password,
        );
        SetUser(result.user.email);

        navigate("/Trips");
      } else {
        result = await createUserWithEmailAndPassword(
          auth,
          input.Email,
          input.Password,
        );
      }

      SetUser(result.user.email);
      navigate("/Trips");
    } catch (error) {
      console.log(error.message);
    }
  };

  const handlegooglelogin = async () => {
    try {
      const result = await signInWithPopup(auth, GoogleProvider);
      SetUser(result.user.email);
      navigate("/Trips");
    } catch (error) {
      console.log(error.message);
    }
  };

  return (
    <Container
      fluid
      className="d-flex justify-content-center align-items-center min-vh-100 py-4"
      style={{
        background: "linear-gradient(135deg, #e0eafc, #cfdef3)",
      }}
    >
      <Row className="w-100 justify-content-center">
        <Col xs={12} sm={10} md={7} lg={5} xl={4}>
          <Card className="border-0 shadow-lg rounded-4">
            <Card.Body className="p-4 p-md-5">
              <div className="text-center mb-4">
                <h2 className="fw-bold text-primary">TripNest</h2>

                <h4 className="fw-bold mt-3">
                  {islogin ? "Welcome Back!" : "Create Account"}
                </h4>

                <p className="text-secondary">
                  {islogin
                    ? "Login to continue your journey"
                    : "Sign up and start your journey"}
                </p>
              </div>

              <Form onSubmit={handlesubmit}>
                <Form.Group className="mb-3">
                  <Form.Label className="fw-semibold">Email Address</Form.Label>

                  <Form.Control
                    type="email"
                    placeholder="Enter your email"
                    value={input.Email}
                    onChange={(e) => handlechange("Email", e)}
                    required
                    size="lg"
                  />
                </Form.Group>

                <Form.Group className="mb-4">
                  <Form.Label className="fw-semibold">Password</Form.Label>

                  <Form.Control
                    type="password"
                    placeholder="Enter your password"
                    value={input.Password}
                    onChange={(e) => handlechange("Password", e)}
                    required
                    minLength={6}
                    size="lg"
                  />
                </Form.Group>

                <Button
                  type="submit"
                  variant="primary"
                  className="w-100 py-2 fw-semibold rounded-3"
                  size="lg"
                >
                  {islogin ? "Login" : "Create Account"}
                </Button>

                <div className="text-center my-3 text-secondary">OR</div>

                <Button
                  type="button"
                  variant="outline-dark"
                  className="w-100 py-2 rounded-3 fw-semibold"
                  onClick={handlegooglelogin}
                >
                  <i className="bi bi-google me-2"></i>
                  Continue with Google
                </Button>
              </Form>

              <div className="text-center mt-4">
                <span className="text-secondary">
                  {islogin
                    ? "Don't have an account?"
                    : "Already have an account?"}
                </span>

                <Button
                  variant="link"
                  className="text-decoration-none fw-bold"
                  onClick={() => SetIslogin(!islogin)}
                >
                  {islogin ? "Sign Up" : "Login"}
                </Button>
              </div>

              {user && (
                <div className="alert alert-success mt-3 mb-0 text-center">
                  Welcome {user}
                </div>
              )}
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Login;
