import { useState } from "react";
import ArrayBar from "./ArrayBar";

const ARRAY  = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100];
const TARGET = 70;

function BinearySearchVisualization() {
  const [left,  setLeft]  = useState(0);
  const [right, setRight] = useState(ARRAY.length - 1);
  const [mid,   setMid]   = useState(Math.floor((ARRAY.length - 1) / 2));
  const [phase, setPhase] = useState("idle");    // idle | searching | found | done
  const [msg,   setMsg]   = useState(`Target is ${TARGET}. Press Next Step.`);
  const [gone,  setGone]  = useState(new Set()); // eliminated indices

  function nextStep() {
    if (phase === "found" || phase === "done") return;

    // Search exhausted
    if (left > right) {
      setPhase("done");
      setMsg(`${TARGET} is not in the array.`);
      return;
    }

    const midVal = ARRAY[mid];

    // Hit!
    if (midVal === TARGET) {
      setPhase("found");
      setMsg(`Found! ${TARGET} is at index ${mid}.`);
      return;
    }

    // Too high — eliminate right half
    if (midVal > TARGET) {
      const newRight = mid - 1;
      const newMid   = Math.floor((left + newRight) / 2);
      setGone(prev => { const s = new Set(prev); for (let i = mid; i <= right; i++) s.add(i); return s; });
      setRight(newRight);
      setMid(newMid);
      setPhase("searching");
      setMsg(`${midVal} > ${TARGET} → search left half. New mid: index ${newMid} (${ARRAY[newMid]}).`);
      return;
    }

    // Too low — eliminate left half
    const newLeft = mid + 1;
    const newMid  = Math.floor((newLeft + right) / 2);
    setGone(prev => { const s = new Set(prev); for (let i = left; i <= mid; i++) s.add(i); return s; });
    setLeft(newLeft);
    setMid(newMid);
    setPhase("searching");
    setMsg(`${midVal} < ${TARGET} → search right half. New mid: index ${newMid} (${ARRAY[newMid]}).`);
  }

  // Colours driven by phase
  const STATUS_COLOR = {
    idle:      { bg: "#E6F1FB", text: "#0C447C", border: "#B5D4F4" },
    searching: { bg: "#E6F1FB", text: "#0C447C", border: "#B5D4F4" },
    found:     { bg: "#EAF3DE", text: "#27500A", border: "#C0DD97" },
    done:      { bg: "#FCEBEB", text: "#791F1F", border: "#F7C1C1" },
  }[phase];

  const finished = phase === "found" || phase === "done";

  return (
    <div style={{ padding: "1rem" }}>
      <h2>Binary Search</h2>
      <p>Target: <strong>{TARGET}</strong></p>

      {/* Status banner */}
      <div style={{
        padding: "10px 14px", margin: "12px 0", borderRadius: 6,
        fontSize: 14, background: STATUS_COLOR.bg,
        color: STATUS_COLOR.text, border: `1px solid ${STATUS_COLOR.border}`,
      }}>
        {msg}
      </div>

      {/* Button */}
      <button
        onClick={nextStep}
        disabled={finished}
        style={{
          padding: "8px 18px", marginBottom: 12, borderRadius: 5,
          border: "none", fontSize: 14, cursor: finished ? "not-allowed" : "pointer",
          background: finished ? "#aaa" : "#185FA5", color: "#fff",
        }}
      >
        Next Step
      </button>

      {/* Legend */}
      <div style={{ display: "flex", gap: 14, flexWrap: "wrap", fontSize: 12, marginBottom: 4 }}>
        {[["#378ADD","Left"],["#EF9F27","Mid"],["#1D9E75","Right"],["#639922","Found"],["#D3D1C7","Eliminated"]].map(
          ([color, label]) => (
            <span key={label} style={{ display:"flex", alignItems:"center", gap:4 }}>
              <span style={{ width:10, height:10, borderRadius:2, background:color, display:"inline-block" }}/>
              {label}
            </span>
          )
        )}
      </div>

      <ArrayBar arr={ARRAY} pointers={{ left, middle: mid, right, found: phase === "found", eliminated: gone }} />
    </div>
  );
}

export default BinarySearchVisualization;