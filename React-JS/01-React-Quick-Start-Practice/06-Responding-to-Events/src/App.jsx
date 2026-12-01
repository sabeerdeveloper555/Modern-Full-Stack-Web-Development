import "./App.css";

function Button(props) {
  return (
    <>
      <div className="container">
        <div className="button-container">
          <button onClick={props.handleClick}>Click me</button>
        </div>
      </div>
    </>
  );
}

function App() {
  function handleClick() {
    console.log("Button clicked");
  }

  return (
    <>
      <Button handleClick={handleClick} />
    </>
  );
}

export default App;
