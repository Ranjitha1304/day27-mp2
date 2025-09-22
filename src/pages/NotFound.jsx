import React from "react";
import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="notfound-page">
      <h1>404</h1>
      <p>Oops! Page not found.</p>
      <Link to="/" className="btn-home">Go to Home</Link>
    </div>
  );
}

export default NotFound;
