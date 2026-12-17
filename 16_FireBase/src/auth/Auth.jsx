import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
} from "firebase/auth";
import React, { useState } from "react";
import { auth } from "../config/FireBase";
const GoogleProvider = new GoogleAuthProvider();

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [authData, setAuthdata] = useState({
    Email: "",
    Password: "",
  });

  const [user, setUser] = useState("");

  const handlechange = (feild, e) => {
    setAuthdata((prev) => {
      return {
        ...prev,
        [feild]: e.target.value,
      };
    });
  };

  const handlesubmit = async (e) => {
    e.preventDefault();

    try {
      if (isLogin) {
        const result = await signInWithEmailAndPassword(
          auth,
          authData.Email,
          authData.Password,
        );

        setUser(result.user.email);
      } else {
        const result = await createUserWithEmailAndPassword(
          auth,
          authData.Email,
          authData.Password,
        );

        setUser(result.user.email);
      }
    } catch (error) {
      console.log("Error Code:", error.code);
      console.log("Error Message:", error.message);
    }

    console.log(authData);
  };
  const handleGoogleLogin = async () => {
    try {
      const result = await signInWithPopup(auth, GoogleProvider);
      setUser(result.user.email);
    } catch (error) {
      console.log("google login error", error.message);
    }
  };

  return (
    <>
      <div className="card mx-auto w-25 d-flex text-center">
        <h1>{isLogin ? "Login" : "Sign Up"}</h1>

        <form action="" onSubmit={handlesubmit}>
          <input
            type="email"
            placeholder="Enter Email"
            value={authData.Email}
            onChange={(e) => handlechange("Email", e)}
          />
          <br />
          <br />
          <input
            type="password"
            placeholder="Enter Password"
            value={authData.Password}
            onChange={(e) => handlechange("Password", e)}
          />
          <br />
          <br />
          <button className="btn btn-warning rounded-4">{isLogin ? "Login" : "SingUp"}</button>
          <br />
          <br />
          <button className="btn btn-success rounded-4" type="button" onClick={() => setIsLogin(!isLogin)}>
            {isLogin ? "new user? SingUp" : "Alredy User ? Login"}
          </button>
          <br /><br />

          <button className="btn btn-primary rounded-4" type="button" onClick={handleGoogleLogin}>
            Login with google
          </button>
        </form>

        {user && <h3>WelCome :- {user}</h3>}
      </div>
    </>
  );
};

export default Auth;
