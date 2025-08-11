import React, { useState } from "react";
import "../index.css"; // separate CSS
import loginImage from "../assets/login-image.png";
import { Link, useNavigate } from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [toast, setToast] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    if (!email || !password) {
      setToast("Please fill in all fields");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setToast("Enter a valid email address.");
      return;
    }

    setToast("Login successfully!");
    setTimeout(() => {
      setToast("");
      navigate("/dashboard");
    }, 1500);
  };

  return (
    <div className="login-page" style={{ position: "relative" }}>
      {/* Toast at top center */}
      {toast && (
        <div className={`form-toast ${toast.includes("success") ? "success" : "error"}`}>
          {toast}
        </div>
      )}

      <div className="login-container">
        <div className="login-form-container">
          <h1 className="title">GoodFarm</h1>
          <h2 className="subtitle">Welcome you to our farm</h2>

          <form onSubmit={handleLogin}>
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

            <div className="forgot-link">
              <Link to="/ForgotPassword">Forgot password?</Link>
            </div>

            <button type="submit" className="login-btn">Login</button>

            <div className="social-login">
              <div className="or-text">Or</div>

              <button type="button" className="google-btn">
                <img
                  src="https://img.icons8.com/color/16/000000/google-logo.png"
                  alt="Google logo"
                  className="social-icon"
                />
                Sign in with Google
              </button>

              <button type="button" className="facebook-btn">
                <img
                  src="https://img.icons8.com/color/16/000000/facebook-new.png"
                  alt="Facebook logo"
                  className="social-icon"
                />
                Sign in with Facebook
              </button>
            </div>
          </form>

          <div className="signup-link">
            Don't have an account? <Link to="/signup">Sign up</Link>
          </div>
        </div>

        <div className="image-container">
          <img src={loginImage} alt="login" />
        </div>
      </div>
    </div>
  );
};

export default Login;
