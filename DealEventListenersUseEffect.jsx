import { useState, useEffect } from "react";

function DealEventListenersUseEffect() {
  const [width, setWidth] = useState(window.innerWidth);
  useEffect(() => {
    const handleResize = () => setWidth(window.innerWidth);
    window.addEventListener("resiize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <div>
      <h1>window width</h1>
      <h2>{width}px</h2>
    </div>
  );
}

export default DealEventListenersUseEffect;
