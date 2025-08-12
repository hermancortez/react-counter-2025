import { useState } from "react";
import "./App.css";



const App = () => {

const [count, setCount] = useState(10);

const handleAdd = () => {
  setCount(count + 1);
};
const handleSubtract = () => {
  setCount(count - 1);
};
const handleReset = () => {
  setCount(10);
};

  return (
    <div className="container">
      <h1>Counter: {count}</h1>
      <hr/>
      <button onClick={handleAdd}>+</button>
      <button onClick={handleSubtract}>-</button>
      <button onClick={handleReset}>Reset</button>
      <p>Welcome to my React application.</p>
    </div>
  );
};
export default App;
