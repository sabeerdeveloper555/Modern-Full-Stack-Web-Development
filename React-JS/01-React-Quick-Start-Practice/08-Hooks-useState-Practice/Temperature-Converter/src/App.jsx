import { useState } from "react";
import "./App.css";

function App() {
  const [temperature, setTemperature] = useState("");

  // Celsius to Fahrenheit
  const fahrenheit = Math.round((Number(temperature) * 9) / 5 + 32);

  // Fahrenheit to Celsius
  const celsius = Math.round(((Number(temperature) - 32) * 5) / 9);

  return (
    <div className="app-container">
      <div className="converter-card">
        <h1>Temperature Converter</h1>
        <p className="subtitle">
          Convert temperatures between Celsius and Fahrenheit.
        </p>

        <div className="input-group">
          <label htmlFor="temperature">Enter Temperature</label>

          <input
            id="temperature"
            type="number"
            placeholder="e.g. 25"
            value={temperature}
            onChange={(e) => setTemperature(e.target.value)}
          />
        </div>

        {temperature !== "" && (
          <div className="results-container">
            <div className="result-card">
              <span>Celsius to Fahrenheit</span>
              <h2>
                {temperature}°C <span>=</span> {fahrenheit}°F
              </h2>
            </div>

            <div className="result-card">
              <span>Fahrenheit to Celsius</span>
              <h2>
                {temperature}°F <span>=</span> {celsius}°C
              </h2>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
