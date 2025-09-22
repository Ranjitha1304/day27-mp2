import React from "react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="home-page">
      <section className="hero">
        <h1>Welcome to E-Shop</h1>
        <p>Discover amazing products and deals just for you!</p>
        <Link to="/products" className="btn-explore">Explore Products</Link>
      </section>

      <section className="features">
        <div className="feature-card">
          <h3>Fast Delivery</h3>
          <p>Get your orders delivered in record time.</p>
        </div>
        <div className="feature-card">
          <h3>Secure Payment</h3>
          <p>100% secure payment options for peace of mind.</p>
        </div>
        <div className="feature-card">
          <h3>Best Quality</h3>
          <p>We offer only top-quality products from trusted brands.</p>
        </div>
      </section>
    </div>
  );
}

export default Home;
