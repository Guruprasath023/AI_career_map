import React from "react";

export default function Login({ onLogin }) {
  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>AI Career Platform</h1>
        <p style={styles.subtitle}>Select Your Role</p>

        <button style={styles.button} onClick={() => onLogin("student")}>
          Student Login
        </button>

        <button style={styles.button} onClick={() => onLogin("company")}>
          Company Login
        </button>

        <button style={styles.button} onClick={() => onLogin("institution")}>
          Institution Login
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #0f2027, #203a43, #2c5364)",
  },
  card: {
    background: "white",
    padding: "40px",
    borderRadius: "15px",
    textAlign: "center",
    width: "320px",
  },
  title: { marginBottom: "10px" },
  subtitle: { marginBottom: "20px", color: "gray" },
  button: {
    width: "100%",
    padding: "12px",
    margin: "10px 0",
    borderRadius: "8px",
    border: "none",
    background: "#2c5364",
    color: "white",
    fontSize: "16px",
    cursor: "pointer",
  },
};