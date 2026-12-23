export default function LoaderSection() {
  return (
    <div style={{ position: "relative" }}>
      {/* Spinning rings loader */}
      <div style={{ position: "relative", width: "120px", height: "120px" }}>
        {/* Outer ring */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            border: "6px solid transparent",
            borderTopColor: "#18AC8F",
            borderRightColor: "#18AC8F",
            borderRadius: "50%",
            animation: "spin 1s linear infinite",
          }}
        ></div>

        {/* Middle ring */}
        <div
          style={{
            position: "absolute",
            inset: "10px",
            border: "6px solid transparent",
            borderBottomColor: "#f79904",
            borderLeftColor: "#f79904",
            borderRadius: "50%",
            animation: "spinReverse 1.5s linear infinite",
          }}
        ></div>

        {/* Inner ring */}
        <div
          style={{
            position: "absolute",
            inset: "20px",
            border: "5px solid transparent",
            borderTopColor: "#18AC8F",
            borderRadius: "50%",
            animation: "spin 2s linear infinite",
          }}
        ></div>

        {/* Center pulsing dot */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              width: "16px",
              height: "16px",
              background: "linear-gradient(135deg, #18AC8F 0%, #f79904 100%)",
              borderRadius: "50%",
              animation: "pulse 1.5s ease-in-out infinite",
            }}
          ></div>
        </div>
      </div>
    </div>
  );
}
