import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const defaultFlow = {
  step1Completed: false,
  step2Slot: null,
  step3Slot: null,
  step4Completed: false,
};

export default function Dashboard() {
  const nav = useNavigate();
  const [flowStatus, setFlowStatus] = useState(defaultFlow);

  useEffect(() => {
    const stored = localStorage.getItem("flowStatus");
    if (stored) {
      setFlowStatus(JSON.parse(stored));
    }
  }, []);

  const getStatus = (label) => {
    if (label === "step1") return flowStatus.step1Completed ? "Completed" : "Not started";
    if (label === "step2") return flowStatus.step2Slot ? "Scheduled" : "Not scheduled";
    if (label === "step3") return flowStatus.step3Slot ? "Scheduled" : "Not scheduled";
    if (label === "step4") return flowStatus.step4Completed ? "Completed" : "Pending";
    return "";
  };

  const cardStyle = {
    background: "#11161f",
    padding: "18px 18px 20px",
    borderRadius: 14,
    border: "1px solid rgba(255,255,255,0.05)",
    marginBottom: 14,
  };

  const statusStyle = (status) => ({
    fontSize: 13,
    color: status === "Completed" || status === "Scheduled" ? "#00c896" : "#ffb347",
    marginBottom: 6,
  });

  return (
    <div className="container">
      <h2>Welcome to AirTech Flow</h2>
      <p style={{ marginBottom: 20 }}>
        We guide you through four stages to remove your fear of public speaking.
      </p>

      {/* Step 1 */}
      <div style={cardStyle}>
        <h3>Step 1 — Solo Recording</h3>
        <p style={statusStyle(getStatus("step1"))}>
          Status: {getStatus("step1")}
        </p>
        <p style={{ fontSize: 14 }}>
          Record a 45-second video to get your first AI analysis on tone,
          pacing, and presence.
        </p>
        <button onClick={() => nav("/record")}>Go to Recording</button>
      </div>

      {/* Step 2 */}
      <div style={cardStyle}>
        <h3>Step 2 — 1-on-1 Interaction</h3>
        <p style={statusStyle(getStatus("step2"))}>
          Status: {getStatus("step2")}
        </p>
        <p style={{ fontSize: 14 }}>
          Practice talking with one person in a low-pressure, matched 1-on-1
          video call.
        </p>
        <button onClick={() => nav("/one-on-one")}>Plan 1-on-1 Session</button>
      </div>

      {/* Step 3 */}
      <div style={cardStyle}>
        <h3>Step 3 — Group Discussion</h3>
        <p style={statusStyle(getStatus("step3"))}>
          Status: {getStatus("step3")}
        </p>
        <p style={{ fontSize: 14 }}>
          Join a small group discussion to practice speaking in front of others
          and reduce stage fear.
        </p>
        <button onClick={() => nav("/group-discussion")}>
          Plan Group Discussion
        </button>
      </div>

      {/* Step 4 */}
      <div style={cardStyle}>
        <h3>Step 4 — Personalized Drills</h3>
        <p style={statusStyle(getStatus("step4"))}>
          Status: {getStatus("step4")}
        </p>
        <p style={{ fontSize: 14 }}>
          Work on tone, pacing, and confidence with targeted drills based on
          your performance.
        </p>
        <button onClick={() => nav("/drills")}>Go to Drills</button>
      </div>
    </div>
  );
}
