import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";

const Home = () => {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const navigate = useNavigate();

  const handleSearch = () => {
    if (!from || !to) {
      alert("Please select both From and To locations");
      return;
    }

    navigate("/buses", {
      state: { from, to }
    });
  };

  return (
    <div className="home-container">
      <h1 className="home-title">Book Your Bus Journey</h1>

      <div className="search-box">
        <select value={from} onChange={(e) => setFrom(e.target.value)}>
          <option value="">From</option>
          <option value="Chennai">Chennai</option>
          <option value="Bangalore">Bangalore</option>
          <option value="Coimbatore">Coimbatore</option>
          <option value="Madurai">Madurai</option>
          <option value="Hyderabad">Hyderabad</option>
        </select>

        <select value={to} onChange={(e) => setTo(e.target.value)}>
          <option value="">To</option>
          <option value="Bangalore">Bangalore</option>
          <option value="Chennai">Chennai</option>
          <option value="Madurai">Madurai</option>
          <option value="Coimbatore">Coimbatore</option>
          <option value="Hyderabad">Hyderabad</option>
          <option value="Trichy">Trichy</option>
        </select>

        <button onClick={handleSearch}>Search Buses</button>
      </div>

      <div className="features-section">
        <div className="feature-item">
          <div className="feature-icon">🛡️</div>
          <div className="feature-title">Safety +</div>
          <div className="feature-desc">With Safety+ we have brought in a set of measures like Sanitized buses, mandatory masks etc. to ensure you travel safely.</div>
        </div>
        <div className="feature-item">
          <div className="feature-icon">💰</div>
          <div className="feature-title">Lowest Prices</div>
          <div className="feature-desc">We ensure you get the best prices for your bus tickets. No hidden charges, just the best deals.</div>
        </div>
        <div className="feature-item">
          <div className="feature-icon">📞</div>
          <div className="feature-title">24/7 Support</div>
          <div className="feature-desc">We are here for you 24/7 to answer all your queries and ensuring you have a smooth journey.</div>
        </div>
      </div>
    </div>
  );
};

export default Home;
