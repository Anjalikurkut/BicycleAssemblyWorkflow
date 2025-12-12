import React from "react";

export default function BicycleCard({ bicycle }) {
  return (
    <div style={styles.card}>
      <h3 style={styles.title}>{bicycle.name}</h3>
      <p style={styles.info}>ID: {bicycle.bicycleId}</p>
      <p style={styles.info}>Created: {new Date(bicycle.createdAt).toLocaleDateString()}</p>
      <p style={styles.status}>Status: <strong>{bicycle.status}</strong></p>
    </div>
  );
}

const styles = {
  card: {
    padding: "15px",
    background: "#fff",
    borderRadius: "8px",
    boxShadow: "0px 1px 4px rgba(0,0,0,0.2)",
    marginBottom: "12px",
    borderLeft: "4px solid #667eea",
  },
  title: {
    margin: "0 0 10px 0",
    fontSize: "16px",
    color: "#333",
  },
  info: {
    margin: "5px 0",
    fontSize: "13px",
    color: "#666",
  },
  status: {
    margin: "10px 0 0 0",
    fontSize: "14px",
    color: "#333",
  }
};
