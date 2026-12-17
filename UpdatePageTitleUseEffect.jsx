import { useState, useEffect } from "react";
function UpdatePageTitleUseEffect() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    document.title = `count : ${count}`;
  }, [count]);
  return (
    <div>
      <p>count : {count}</p>
      <button onClick={() => setCount(count + 1)}>inCrease</button>
    </div>
  );
}

export default UpdatePageTitleUseEffect;
