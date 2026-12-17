import { useState, useEffect } from "react";

function CleanUpUseEffect() {
  const [message, setMessage] = useState("hello world!!");
  useEffect(() => {
    const timeout = setTimeout(() => {
      setMessage("");
    }, 5000);

    return () => {
      clearTimeout(timeout);
    };
  }, []);
  return <h2>{message}</h2>;
}

export default CleanUpUseEffect;
