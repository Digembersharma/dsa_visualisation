function ArrayBar({ arr, pointers }) {
  function getColor(index) {
    if (!pointers) return "steelblue";
    const { left, middle, right, found, eliminated } = pointers;
    if (found && index === middle) return "#639922";
    if (eliminated?.has(index))   return "#D3D1C7";
    if (index === middle)          return "#EF9F27";
    if (index === left)            return "#378ADD";
    if (index === right)           return "#1D9E75";
    return "steelblue";
  }

  function getPtrLabel(index) {
    if (!pointers) return "";
    const { left, middle, right } = pointers;
    const parts = [];
    if (index === left)   parts.push("L");
    if (index === middle) parts.push("M");
    if (index === right)  parts.push("R");
    return parts.join("/");
  }

  return (
    <div
      style={{
        display: "flex",
        gap: "10px",
        alignItems: "flex-end",
        height: "300px",
        marginTop: "20px",
      }}
    >
      {arr.map((value, index) => {
        const label = getPtrLabel(index);
        return (
          <div key={index} style={{ textAlign: "center" }}>
            {/* Pointer label above bar */}
            <div
              style={{
                height: 22,
                fontSize: 11,
                fontWeight: 600,
                color: "#333",
                marginBottom: 2,
              }}
            >
              {label}
            </div>

            {/* Bar */}
            <div
              style={{
                width: "36px",
                height: `${value * 2}px`,   // ×2 so small values are still visible
                backgroundColor: getColor(index),
                borderRadius: "4px 4px 0 0",
                transition: "background-color 0.3s ease",
                marginBottom: "5px",
              }}
            />

            {/* Value */}
            <div style={{ fontSize: "13px", fontWeight: "bold", color: "#333" }}>
              {value}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default ArrayBar;