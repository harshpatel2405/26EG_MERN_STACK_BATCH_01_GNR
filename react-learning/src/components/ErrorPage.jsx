
import React from "react";
import { Link } from "react-router-dom";

const ErrorPage = () => {
  return (
    <div
      style={{
        minHeight: "80vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#f8fafc",
        fontFamily: "Arial, sans-serif",
        padding: "30px",
        textAlign: "center",
      }}
    >
      <div style={{ maxWidth: "550px" }}>

        <h1
          style={{
            fontSize: "110px",
            fontWeight: "800",
            color: "#2563eb",
            margin: "0",
            lineHeight: "1.2",
          }}
        >
          404
        </h1>

        <h2
          style={{
            fontSize: "30px",
            color: "#1e293b",
            margin: "15px 0",
          }}
        >
          Oops! Page Not Found
        </h2>

        <p
          style={{
            fontSize: "16px",
            color: "#64748b",
            lineHeight: "1.7",
            marginBottom: "30px",
          }}
        >
          The page you are looking for might have been removed,
          had its name changed, or is temporarily unavailable.
        </p>

        <Link
          to="/home"
          style={{
            display: "inline-block",
            padding: "13px 28px",
            background: "#2563eb",
            color: "#ffffff",
            textDecoration: "none",
            borderRadius: "8px",
            fontSize: "15px",
            fontWeight: "600",
            transition: "0.2s",
          }}
        >
          ← Back to Home
        </Link>

      </div>
    </div>
  );
};

export default ErrorPage;
