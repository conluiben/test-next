"use client";

import React from "react";

const NotFoundPage = () => {
  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
      <h1>404 - Page Not Found</h1>
      <p>Oops! The page you're looking for does not exist.</p>
      <a href="/" style={{ color: "#0070f3", textDecoration: "none" }}>
        Go Back to Home
      </a>
    </div>
  );
};

export default NotFoundPage;
