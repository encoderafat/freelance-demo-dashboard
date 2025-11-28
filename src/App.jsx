// src/App.jsx
import React from "react";

function Chart({ title }) {
  return (
    <div style={{ border: "1px solid #ccc", padding: "8px", marginBottom: "8px" }}>
      <h3>{title}</h3>
      <p>[Demo chart placeholder]</p>
    </div>
  );
}

export default function App() {
  return (
    <div style={{ padding: "16px", fontFamily: "sans-serif" }}>
      <h1>TechCorp Analytics Dashboard</h1>
      <p>This is a demo dashboard with three analytics charts.</p>

      <Chart title="Monthly Active Users" />
      <Chart title="Revenue by Product" />
      <Chart title="Support Tickets Over Time" />

      {/* NOTE:
        - There is NO user authentication implementation.
        - There is NO CSV export feature.
        - Only the basic charts are present.
      */}
    </div>
  );
}