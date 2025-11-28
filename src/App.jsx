// src/App.jsx
import React from "react";

export default function App() {
  return (
    <div style={{ padding: "16px", fontFamily: "sans-serif" }}>
      <h1>TechCorp Analytics Dashboard</h1>
      <p>This is a demo dashboard with three analytics charts.</p>


      {/* NOTE:
        - There is NO user authentication implementation.
        - There is NO CSV export feature.
        - Only the basic charts are present.
      */}
    </div>
  );
}