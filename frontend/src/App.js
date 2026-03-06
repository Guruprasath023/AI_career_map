import React, { useState } from "react";
import Login from "./Login";
import { Radar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend
);

function App() {
  const [role, setRole] = useState(null);
  const [skills, setSkills] = useState("");
  const [result, setResult] = useState(null);

  if (!role) {
    return <Login onLogin={setRole} />;
  }

  const analyze = async () => {
    const response = await fetch("http://127.0.0.1:8000/analyze", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ skills }),
    });

    const data = await response.json();
    setResult(data);
  };

  const chartData = result && {
    labels: ["Technical", "Creative", "Analytical", "Interpersonal"],
    datasets: [
      {
        label: "Skill DNA",
        data: [
          result.technical,
          result.creative,
          result.analytical,
          result.interpersonal,
        ],
        backgroundColor: "rgba(54, 162, 235, 0.2)",
        borderColor: "rgba(54, 162, 235, 1)",
        borderWidth: 2,
      },
    ],
  };

  return (
    <div style={styles.page}>
      <h2 style={styles.dashboardTitle}>{role.toUpperCase()} DASHBOARD</h2>

      <div style={styles.card}>
        <h1>AI Skill DNA Analyzer</h1>

        <input
          style={styles.input}
          placeholder="Enter skills (Python, AI, Leadership)"
          value={skills}
          onChange={(e) => setSkills(e.target.value)}
        />

        <button style={styles.button} onClick={analyze}>
          Analyze
        </button>

        {result && (
          <div style={{ marginTop: "30px" }}>
            <Radar data={chartData} />
          </div>
        )}

        {result?.careers && result.careers.length > 0 && (
          <div style={{ marginTop: "30px" }}>
            <h3>Recommended Careers</h3>

            {result.careers.map((career, index) => (
              <div key={index} style={styles.careerCard}>
                {career.title} — Match Score: {career.match}%
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    padding: "40px",
    background: "linear-gradient(135deg, #0f2027, #203a43, #2c5364)",
    textAlign: "center",
  },
  dashboardTitle: {
    color: "white",
    marginBottom: "20px",
  },
  card: {
    background: "white",
    padding: "30px",
    borderRadius: "15px",
    maxWidth: "600px",
    margin: "auto",
  },
  input: {
    padding: "10px",
    width: "70%",
    marginRight: "10px",
  },
  button: {
    padding: "10px 20px",
    background: "#2c5364",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
  careerCard: {
    background: "#f1f1f1",
    padding: "12px",
    margin: "10px",
    borderRadius: "8px",
  },
};

export default App;