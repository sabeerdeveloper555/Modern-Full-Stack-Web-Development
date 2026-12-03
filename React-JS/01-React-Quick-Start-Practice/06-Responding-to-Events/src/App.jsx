import { useState } from "react";

import "./App.css";

function Button() {
  const [count, setCount] = useState(0);

  function handleClick() {
    setCount(count + 1);
  }
  return (
    <>
      <div className="container">
        <div className="button-container">
          <button onClick={handleClick}>Click {count} times</button>
        </div>
      </div>
    </>
  );
}


function App() {
  return (
    <>
      <Button />
      <Button />
    </>
  );
}

export default App;
