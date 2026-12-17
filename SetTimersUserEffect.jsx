import { useState, useEffect } from "react";

function SetTimersUseEffect() {
  const [second, setSecond] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => {
      setSecond((prev) => prev + 1);
    }, 1000);

    return () => {
      clearInterval(interval);
    };
  }, []);

  return <h1>time: {second} second </h1>;
}

export default SetTimersUseEffect;
 