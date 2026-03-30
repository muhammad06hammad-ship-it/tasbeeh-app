import { useState } from "react";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      
      <h1 style={{ fontSize: "100px" }}>{count}</h1>

      <button
        style={{
          backgroundColor: "green",
          color: "white",
          padding: "10px",
          margin: "10px"
        }}
        onClick={() => setCount(count + 1)}
      >
        Count
      </button>

      <button
        style={{
          backgroundColor: "red",
          color: "white",
          padding: "10px",
          margin: "10px"
        }}
        onClick={() => setCount(0)}
      >
        Reset
      </button>

    </div>
  );
}

export default App;