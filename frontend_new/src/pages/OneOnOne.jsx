import { useState, useEffect } from "react";

const defaultFlow = {
  step1Completed: false,
  step2Slot: null,
  step3Slot: null,
  step4Completed: false,
};

export default function OneOnOne() {
  const [flowStatus, setFlowStatus] = useState(defaultFlow);
  const [slot, setSlot] = useState("");
  const [matchInfo, setMatchInfo] = useState(null);

  useEffect(() => {
    const stored = localStorage.getItem("flowStatus");
    if (stored) {
      const parsed = JSON.parse(stored);
      setFlowStatus(parsed);
      if (parsed.step2Slot) {
        setMatchInfo(parsed.step2Slot);
      }
    }
  }, []);

  const handleMatch = () => {
    if (!slot) {
      alert("Please select a time slot first.");
      return;
    }

    // Simulated match result
    const fakeMatch = {
      partnerName: "Alex (matched)",
      time: slot,
      link: "https://meet.airtech.com/1v1-" + Math.random().toString(36).slice(2, 7),
    };

    setMatchInfo(fakeMatch);

    const newFlow = {
      ...flowStatus,
      step2Slot: fakeMatch,
    };
    setFlowStatus(newFlow);
    localStorage.setItem("flowStatus", JSON.stringify(newFlow));
  };

  return (
    <div className="container">
      <h2>Step 2 of 4 — 1-on-1 Interaction</h2>
      <p>
        In this step, we match you with one person so you can practice a
        low-pressure real conversation. This helps you reduce shyness with
        another person.
      </p>

      <h3>Select Your Available Time</h3>
      <select
        value={slot}
        onChange={(e) => setSlot(e.target.value)}
        style={{
          width: "100%",
          padding: 12,
          borderRadius: 10,
          marginBottom: 12,
          background: "#161b22",
          color: "white",
          border: "1px solid rgba(255,255,255,0.1)",
        }}
      >
        <option value="">Choose a slot</option>
        <option value="Today 7:00 PM">Today 7:00 PM</option>
        <option value="Today 9:00 PM">Today 9:00 PM</option>
        <option value="Tomorrow 6:00 PM">Tomorrow 6:00 PM</option>
      </select>

      <button onClick={handleMatch}>Find 1-on-1 Partner</button>

      {matchInfo && (
        <div
          style={{
            marginTop: 20,
            padding: 16,
            borderRadius: 12,
            background: "#11161f",
            border: "1px solid rgba(255,255,255,0.08)",
          }}
        >
          <h3>Match Found 🎉</h3>
          <p>
            <b>Partner:</b> {matchInfo.partnerName}
          </p>
          <p>
            <b>Time:</b> {matchInfo.time}
          </p>
          <p>
            <b>Meeting Link:</b> {matchInfo.link}
          </p>
          <p style={{ fontSize: 13, color: "gray" }}>
            Share this link with your partner when it's time. In the future,
            this can be integrated with a real video platform.
          </p>
        </div>
      )}
    </div>
  );
}
