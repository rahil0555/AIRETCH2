import { useEffect, useState } from "react";
import { BarChart, Bar, XAxis, PieChart, Pie, Cell } from "recharts";
import { useNavigate } from "react-router-dom";

export default function Analytics() {
  const nav = useNavigate();
  const [analysis, setAnalysis] = useState(null);

  useEffect(() => {
    const data = localStorage.getItem("analysis");

    if (!data) {
      setAnalysis({
        scores: {},
        strengths: [],
        weaknesses: [],
        learning_path: []
      });
      return;
    }

    try {
      const parsed = JSON.parse(data);

      // Ensure safe defaults
      setAnalysis({
        scores: parsed.scores || {},
        strengths: parsed.strengths || [],
        weaknesses: parsed.weaknesses || [],
        learning_path: parsed.learning_path || []
      });

    } catch (err) {
      console.error("Error parsing analysis:", err);
      setAnalysis({
        scores: {},
        strengths: [],
        weaknesses: [],
        learning_path: []
      });
    }
  }, []);

  if (!analysis) {
    return (
      <div className="container">
        <h2>Loading...</h2>
      </div>
    );
  }

  // Build chart data safely
  const chartData = [
    { name: "Tone", value: analysis.scores.tone || 0 },
    { name: "Pacing", value: analysis.scores.pacing || 0 },
    { name: "Pronunciation", value: analysis.scores.pronunciation || 0 },
    { name: "Visual", value: analysis.scores.visual_presence || 0 },
    { name: "Conscious", value: analysis.scores.consciousness || 0 },
    { name: "Summary", value: analysis.scores.summary || 0 },
  ];

  const colors = ["#008080", "#D2042D", "#008080", "#D2042D", "#008080", "#D2042D"];

  return (
    <div className="container">
      <h2>Your Analytics (Step 1)</h2>
      <p>Here’s your AI speaking analysis.</p>

      {/* Bar Chart */}
      <div className="chart-wrapper">
        <BarChart width={300} height={200} data={chartData}>
          <XAxis dataKey="name" stroke="#ccc" />
          <Bar dataKey="value">
            {chartData.map((d, i) => (
              <Cell key={i} fill={colors[i]} />
            ))}
          </Bar>
        </BarChart>
      </div>

      {/* Pie Chart */}
      <div className="chart-wrapper">
        <PieChart width={300} height={250}>
          <Pie
            data={chartData}
            cx={150}
            cy={120}
            outerRadius={90}
            innerRadius={40}
            dataKey="value"
          >
            {chartData.map((d, i) => (
              <Cell key={i} fill={colors[i]} />
            ))}
          </Pie>
        </PieChart>
      </div>

      {/* Strengths */}
      <h3>Strengths</h3>
      {analysis.strengths.length > 0 ? (
        <ul>
          {analysis.strengths.map((s, i) => (
            <li key={i}>✅ {s}</li>
          ))}
        </ul>
      ) : (
        <p>No strengths detected.</p>
      )}

      {/* Weaknesses */}
      <h3 style={{ marginTop: 18 }}>Areas to Improve</h3>
      {analysis.weaknesses.length > 0 ? (
        <ul>
          {analysis.weaknesses.map((w, i) => (
            <li key={i} style={{ color: "#D2042D" }}>
              ⚠️ {w}
            </li>
          ))}
        </ul>
      ) : (
        <p>No weaknesses detected.</p>
      )}

      {/* Learning Path */}
      <h3 style={{ marginTop: 18 }}>Learning Path</h3>
      {analysis.learning_path.length > 0 ? (
        <ul>
          {analysis.learning_path.map((l, i) => (
            <li key={i}>📌 {l}</li>
          ))}
        </ul>
      ) : (
        <p>No recommendations available.</p>
      )}

      {/* Continue Button */}
      <button style={{ marginTop: 20 }} onClick={() => nav("/one-on-one")}>
        Continue to Step 2 — 1-on-1 Interaction
      </button>
    </div>
  );
}
