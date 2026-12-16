import { useState } from "react";
import "./App.css";

function App() {
  const [text, setText] = useState("");

  const handleChange = (event) => {
    const inputText = event.target.value;
    setText(inputText);
  };

  const upperCase = () => {
    setText(text.toUpperCase());
  };

  const lowerCase = () => {
    setText(text.toLowerCase());
  };

  return (
    <div className="app-container">
      <div className="app-header">
        <h1 className="app-title">Text Case Converter</h1>
      </div>

      <div className="input-group">
        <input
          type="text"
          placeholder="Enter text here..."
          value={text}
          onChange={handleChange}
        />
      </div>

      <div className="text-converter-btn">
        <button onClick={upperCase}>UpperCase</button>
        <button onClick={lowerCase}>LowerCase</button>
      </div>

      <div className="result-container">
        <h3 className="result-title">Result:</h3>
        <p className="result-text">{text}</p>
      </div>
    </div>
  );
}

export default App;
