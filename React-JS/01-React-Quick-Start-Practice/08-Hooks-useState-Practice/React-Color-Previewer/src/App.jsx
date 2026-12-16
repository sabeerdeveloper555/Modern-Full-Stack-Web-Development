import { useState } from "react";
import "./App.css";

function App() {
  const [color, setColor] = useState("");

  return (
    <div className="color-preview-container">
      <h1>Color Previewer</h1>
      <input
        type="text"
        placeholder="Enter HEX, RGB or RGBA color..."
        value={color}
        onChange={(e) => setColor(e.target.value)}
      />
      <div className="color-preview" style={{ backgroundColor: color }}></div>
      {color !== "" && <p>Color: {color}</p>}
    </div>
  );
}

export default App;
