import { useState } from "react";

import "./App.css";

function Button({count, handleClick}) {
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
  const [count, setCount] = useState(0);

  function handleClick() {
    setCount(count + 1);
  }
  return (
    <>
      <Button count={count} handleClick={handleClick} />
      <Button count={count} handleClick={handleClick} />
    </>
  );
}

export default App;
