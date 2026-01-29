import { useState } from "react";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div
      style={{
        width: "100vw",
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center"
      }}
    >
      <div style={{ textAlign: "center" }}>
        <h1 style={{ fontSize: "60px" }}>{count}</h1>

        <button
          onClick={() => setCount(count + 1)}
          style={{
            backgroundColor: "#1e90ff",
            color: "white",
            padding: "12px 22px",
            marginRight: "12px",
            border: "none",
            borderRadius: "8px",
            fontSize: "20px"
          }}
        >
          +
        </button>

        <button
          onClick={() => setCount(count - 1)}
          style={{
            backgroundColor: "#dc143c",
            color: "white",
            padding: "12px 22px",
            border: "none",
            borderRadius: "8px",
            fontSize: "20px"
          }}
        >
          -
        </button>
      </div>
    </div>
  );
}

export default App;
