import { useState } from "react";

const defaultFlow = {
  step1Completed: false,
  step2Slot: null,
  step3Slot: null,
  step4Completed: false,
};

export default function Drills() {
  const [toneFeedback, setToneFeedback] = useState("");
  const [pacingFeedback, setPacingFeedback] = useState("");
  const [recordingMode, setRecordingMode] = useState(null); // "tone" | "pacing" | null
  const [flowStatus, setFlowStatus] = useState(defaultFlow);

  // ---------------------- AUDIO ANALYSIS CORE ---------------------- //
  const analyzeAudio = async (mode) => {
    try {
      // Ask for mic permission
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const audioContext = new (window.AudioContext || window.webkitAudioContext)();
      const source = audioContext.createMediaStreamSource(stream);
      const analyser = audioContext.createAnalyser();

      analyser.fftSize = 2048;
      const dataArray = new Uint8Array(analyser.fftSize);
      source.connect(analyser);

      const volumes = [];
      let speechFrames = 0;
      const silenceThreshold = 8; // adjust if needed

      setRecordingMode(mode);

      const startTime = audioContext.currentTime;
      const duration = 5; // seconds to listen

      const sample = () => {
        analyser.getByteTimeDomainData(dataArray);

        // Compute simple volume
        let sum = 0;
        for (let i = 0; i < dataArray.length; i++) {
          const val = dataArray[i] - 128;
          sum += val * val;
        }
        const rms = Math.sqrt(sum / dataArray.length);
        volumes.push(rms);

        if (rms > silenceThreshold) {
          speechFrames += 1;
        }

        if (audioContext.currentTime - startTime < duration) {
          requestAnimationFrame(sample);
        } else {
          // Stop listening
          stream.getTracks().forEach((t) => t.stop());
          audioContext.close();
          setRecordingMode(null);
          interpretResults(mode, volumes, speechFrames, duration);
        }
      };

      sample();
    } catch (err) {
      console.error("Mic error:", err);
      if (mode === "tone") {
        setToneFeedback("Could not access microphone. Please allow mic access.");
      } else {
        setPacingFeedback("Could not access microphone. Please allow mic access.");
      }
      setRecordingMode(null);
    }
  };

  // ---------------------- INTERPRETATION LOGIC ---------------------- //
  const interpretResults = (mode, volumes, speechFrames, duration) => {
    if (!volumes.length) {
      if (mode === "tone") {
        setToneFeedback("I didn't hear anything. Try again and read the sentence out loud.");
      } else {
        setPacingFeedback("I didn't hear anything. Try again and read the sentence out loud.");
      }
      return;
    }

    // Basic stats
    const avgVol =
      volumes.reduce((sum, v) => sum + v, 0) / volumes.length;
    const volStd = Math.sqrt(
      volumes.reduce((sum, v) => sum + Math.pow(v - avgVol, 2), 0) /
        volumes.length
    );

    const speechRatio = speechFrames / volumes.length; // how much of the time you were speaking

    if (mode === "tone") {
      // Tone: look at variation in loudness
      if (volStd < 6) {
        setToneFeedback(
          "Your tone sounded quite flat. Try putting more emphasis on the bold words."
        );
      } else if (volStd < 12) {
        setToneFeedback(
          "Decent variation in tone, but you can emphasize the bold words even more."
        );
      } else {
        setToneFeedback(
          "Nice! Your tone shows good emphasis. It likely matches the bold words well."
        );
      }
    } else if (mode === "pacing") {
      // Pacing: how continuously you spoke in the 5 sec
      // roughly interpret speechRatio + duration as speed
      if (speechRatio < 0.3) {
        setPacingFeedback(
          "You spoke too slowly or with long pauses. Try to keep a more continuous pace."
        );
      } else if (speechRatio > 0.8) {
        setPacingFeedback(
          "You spoke very quickly with few pauses. Try to slow down slightly and leave small pauses."
        );
      } else {
        setPacingFeedback(
          "Good pacing! Your speed sounds comfortable and easy to follow."
        );
      }
    }
  };

  const handleMarkCompleted = () => {
    const stored = localStorage.getItem("flowStatus");
    const flow = stored ? JSON.parse(stored) : defaultFlow;

    const newFlow = { ...flow, step4Completed: true };
    setFlowStatus(newFlow);
    localStorage.setItem("flowStatus", JSON.stringify(newFlow));
    alert("Nice! Step 4 drills marked as complete.");
  };

  return (
    <div className="container">
      <h2>Step 4 of 4 — Improvement Drills</h2>

      {/* Tone Drill */}
      <h3>🎵 Tone Drill</h3>
      <p>Say this sentence, emphasizing the <b>bold</b> words:</p>
      <p>
        <b>I really</b> enjoyed the <b>presentation today</b>.
      </p>

      <button
        onClick={() => analyzeAudio("tone")}
        disabled={recordingMode !== null}
      >
        {recordingMode === "tone" ? "Listening..." : "Start Tone Check"}
      </button>

      {toneFeedback && (
        <p style={{ marginTop: 10 }}>{toneFeedback}</p>
      )}

      <hr style={{ margin: "20px 0" }} />

      {/* Pacing Drill */}
      <h3>⏱ Pacing Drill</h3>
      <p>Read this at a steady pace:</p>
      <i>"Good communication builds confidence and clarity."</i>

      <br />
      <br />

      <button
        onClick={() => analyzeAudio("pacing")}
        disabled={recordingMode !== null}
      >
        {recordingMode === "pacing" ? "Listening..." : "Check My Pacing"}
      </button>

      {pacingFeedback && (
        <p style={{ marginTop: 10 }}>{pacingFeedback}</p>
      )}

      <button style={{ marginTop: 24 }} onClick={handleMarkCompleted}>
        Mark Drills as Done
      </button>
    </div>
  );
}
