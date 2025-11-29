import { useState, useEffect } from "react";

const defaultFlow = {
  step1Completed: false,
  step2Slot: null,
  step3Slot: null,
  step4Completed: false,
};

export default function GroupDiscussion() {
  const [flowStatus, setFlowStatus] = useState(defaultFlow);
  const [slot, setSlot] = useState("");
  const [groupInfo, setGroupInfo] = useState(null);

  useEffect(() => {
    const stored = localStorage.getItem("flowStatus");
    if (stored) {
      const parsed = JSON.parse(stored);
      setFlowStatus(parsed);
      if (parsed.step3Slot) {
        setGroupInfo(parsed.step3Slot);
      }
    }
  }, []);

  const handleGroupMatch = () => {
    if (!slot) {
      alert("Please select a time slot first.");
      return;
    }

    const fakeGroup = {
      size: 4,
      time: slot,
      link: "https://meet.airtech.com/group-" + Math.random().toString(36).slice(2, 7),
    };

    setGroupInfo(fakeGroup);

    const newFlow = {
      ...flowStatus,
      step3Slot: fakeGroup,
    };
    setFlowStatus(newFlow);
    localStorage.setItem("flowStatus", JSON.stringify(newFlow));
  };

  return (
    <div className="container">
      <h2>Step 3 of 4 — Group Discussion</h2>
      <p>
        Now you’ll join a small group discussion to simulate speaking in front
        of multiple people. This is where we really work on public speaking
        fear.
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
        <option value="Friday 7:00 PM">Friday 7:00 PM</option>
        <option value="Saturday 5:00 PM">Saturday 5:00 PM</option>
        <option value="Sunday 11:00 AM">Sunday 11:00 AM</option>
      </select>

      <button onClick={handleGroupMatch}>Find Group Slot</button>

      {groupInfo && (
        <div
          style={{
            marginTop: 20,
            padding: 16,
            borderRadius: 12,
            background: "#11161f",
            border: "1px solid rgba(255,255,255,0.08)",
          }}
        >
          <h3>Group Session Scheduled 🙌</h3>
          <p>
            <b>Group Size:</b> {groupInfo.size} people
          </p>
          <p>
            <b>Time:</b> {groupInfo.time}
          </p>
          <p>
            <b>Meeting Link:</b> {groupInfo.link}
          </p>
          <p style={{ fontSize: 13, color: "gray" }}>
            This link can be used by everyone in the group. Later, you can plug
            in a real video platform here.
          </p>
        </div>
      )}
    </div>
  );
}
