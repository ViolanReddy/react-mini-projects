function App() {
  const buttons = [
    "AC", "BACK", "%", "/",
    "7", "8", "9", "x",
    "4", "5", "6", "-",
    "1", "2", "3", "+",
    "0", ".", "="
  ]

  return (
    <div className="calculator">

      <div className="display">
        0
      </div>

      <div className="buttons">
        {buttons.map((button, index) => (
          <button key={index}>{button}</button>
        ))}
      </div>
    </div>
  );
}

export default App;