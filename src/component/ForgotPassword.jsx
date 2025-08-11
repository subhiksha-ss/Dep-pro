import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/forgot.css";

const ForgotPassword = () => {
  const [toastMessage, setToastMessage] = useState("");
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    confirmPassword: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { email, password, confirmPassword } = formData;

    if (!email || !password || !confirmPassword) {
      setToastMessage("Please fill in all fields");
      return;
    }

    if (password !== confirmPassword) {
      setToastMessage("Passwords do not match");
      return;
    }

    setToastMessage("Password reset successfully!");
    setTimeout(() => {
      navigate("/");
    }, 2000);
  };

  const handleBackToLogin = () => {
    setToastMessage("Redirecting to login page...");
    setTimeout(() => {
      navigate("/");
    }, 1500);
  };

  return (
    <div className="forgot-container">
      <form className="forgot-form" onSubmit={handleSubmit}>
        <h2>Reset Password</h2>

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
        />

        <input
          type="password"
          name="password"
          placeholder="New Password"
          value={formData.password}
          onChange={handleChange}
        />

        <input
          type="password"
          name="confirmPassword"
          placeholder="Confirm Password"
          value={formData.confirmPassword}
          onChange={handleChange}
        />

        <button type="submit">Submit</button>

        <button type="button" className="back-button" onClick={handleBackToLogin}>
          Back to Login
        </button>

        {toastMessage && (
          <div
            className={`toast ${
              toastMessage.includes("successfully") ? "success" : "info"
            }`}
          >
            {toastMessage}
          </div>
        )}
      </form>
    </div>
  );
};

export default ForgotPassword;
