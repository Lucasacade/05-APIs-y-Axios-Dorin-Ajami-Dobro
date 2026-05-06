import React from "react";

function ErrorMessage({ message }) {
  return (
    <div style={{ textAlign: "center", marginTop: "20px", color: "red" }}>
      <h3>{message}</h3>
    </div>
  );
}

export default ErrorMessage;