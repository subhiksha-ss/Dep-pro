import React, { useState } from "react";
import "../index.css";
import signupImage from "../assets/signup-image.png";
import { useNavigate } from "react-router-dom";

const Signup = () => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [toast, setToast] = useState("");
  const navigate = useNavigate();

  const handleSignup = (e) => {
    e.preventDefault();
    if (!firstName || !lastName || !email || !password) {
      setToast("Please fill in all fields");
      setTimeout(() => setToast(""), 2000);
      return;
    }

    setToast("Account created successfully!");
    setTimeout(() => {
      setToast("");
      navigate("/");
    }, 2000);
  };

  const handleBackToLogin = () => {
    setToast("Redirecting to login page...");
    setTimeout(() => {
      setToast("");
      navigate("/");
    }, 2000);
  };

  return (
    <div className="signup-page">
      <div className="signup-container">
        <div className="signup-form-container">
          <h1 className="title">Good Farm welcomes you</h1>
          <h2 className="subtitle1">Good Food!! Good Life!!</h2>
          <h2 className="subtitle">Create Account</h2>

          <form onSubmit={handleSignup}>
            <input
              type="text"
              placeholder="First Name"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
            />
            <input
              type="text"
              placeholder="Last Name"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
            />
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            {toast && toast !== "Account created successfully!" && toast !== "Redirecting to login page..." && (
              <div className="form-error">{toast}</div>
            )}

            <button type="submit" className="login-btn">Sign Up</button>
          </form>

          <div className="signup-link">
            <button onClick={handleBackToLogin} className="back-login-link">
              Back to Login
            </button>
          </div>
        </div>

        <div className="image-container">
          <img src={signupImage} alt="signup" />
        </div>
      </div>

      {(toast === "Account created successfully!" || toast === "Redirecting to login page...") && (
        <div className="toast">{toast}</div>
      )}
    </div>
  );
};

export default Signup;
