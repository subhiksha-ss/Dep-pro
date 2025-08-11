import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../index.css";
import farmImage from "../assets/farm-dashboard.jpg";

const Dashboard = () => {
  const navigate = useNavigate();
  const [showToast, setShowToast] = useState(false);

  const handleLogout = () => {
    setShowToast(true);

    // Hide the toast and redirect after 3 seconds
    setTimeout(() => {
      setShowToast(false);
      navigate("/");
    }, 3000);
  };

  return (
    <div className="dashboard-wrapper">
      {/* Toast Message */}
      {showToast && <div className="logout-toast">Logout successful</div>}

      <button className="logout-btn" onClick={handleLogout}>Logout</button>

      {/* Hero Section */}
      <div className="hero-section">
        <div className="hero-text">
          <h1>Welcome to GoodFarm – Fresh from Our Fields to Your Home 🌿</h1>
          <p>
            At GoodFarm, we believe in delivering nature’s best directly to your table.
            Nestled in the heart of our green village, our farm is run with love, dedication,
            and deep respect for the earth.
          </p>
        </div>
        <div className="hero-image">
          <img src={farmImage} alt="Farm" />
        </div>
      </div>

      {/* Additional Content */}
      <div className="additional-content">
        <h2>🐓 Who We Are</h2>
        <p>
          We are a small, family-owned farm committed to growing healthy, organic, and
          chemical-free produce. Our passion for farming comes from generations of
          working the soil and caring for animals with traditional methods blended
          with modern sustainability practices.
        </p>

        <h2>🍅 What We Grow</h2>
        <ul>
          <li>Organic vegetables: tomatoes, spinach, okra, brinjal, etc.</li>
          <li>Seasonal fruits: bananas, papaya, guava, and more</li>
          <li>Fresh dairy: cow milk, curd, ghee</li>
          <li>Desi eggs and country chicken</li>
        </ul>

        <h2>🌿 Our Promise</h2>
        <ul>
          <li>100% natural and chemical-free farming</li>
          <li>Ethical treatment of animals</li>
          <li>Sustainable farming methods</li>
          <li>Supporting local communities</li>
        </ul>

        <h2>🚜 Our Mission</h2>
        <p>
          To bring you nutritious food while protecting the soil, water, and biodiversity.
          We believe farming should nourish both people and the planet.
        </p>

        <h2>📍 Visit Us</h2>
        <p>
          If you're nearby, we invite you to visit our farm and experience real farming life.
          We love sharing our journey with our customers!
        </p>
      </div>
    </div>
  );
};

export default Dashboard;
