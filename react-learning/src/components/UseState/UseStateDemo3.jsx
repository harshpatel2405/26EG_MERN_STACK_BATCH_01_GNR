
import React, { useState } from "react";

const UseStateDemo3 = () => {
  const password = "abcd";
  const [show, setShow] = useState(true);

  const container = {
    width: "320px",
    margin: "50px auto",
    padding: "25px",
    textAlign: "center",
    backgroundColor: "#f8f9fa",
    borderRadius: "12px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)"
  };

  const passwordBox = {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "12px",
    backgroundColor: "white",
    border: "1px solid #ddd",
    borderRadius: "8px",
    marginTop: "15px"
  };

  const button = {
    border: "none",
    backgroundColor: "#e9ecef",
    borderRadius: "6px",
    padding: "6px 10px",
    cursor: "pointer"
  };

  const icon = {
    width: "25px",
    height: "25px"
  };

  return (
    <div style={container}>
      <h4>Password Visibility</h4>

      <div style={passwordBox}>
        <span style={{ fontSize: "18px", letterSpacing: "3px" }}>
          {show ? password : "*".repeat(password.length)}
        </span>

        <button
          style={button}
          onClick={() => setShow(!show)}
        >
          {show ? (
            <img
              style={icon}
              src="https://cdn-icons-png.flaticon.com/128/2767/2767146.png"
            />
          ) : (
            <img
              style={icon}
              src="https://cdn-icons-png.flaticon.com/128/709/709612.png"
            />
          )}
        </button>
      </div>
    </div>
  );
};

export default UseStateDemo3;
