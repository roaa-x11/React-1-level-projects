import { useState, useEffect } from "react";

function CounterTask() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log("Counter first loaded");
  }, []);
  return (
    <div className="mt-5">
      <h2>Counter</h2>
      <p>count: {count}</p>
      <button onClick={() => setCount(count + 1)} className="btn btn-warning">
        Increment
      </button>
    </div>
  );
}

export default CounterTask;
