import { useState, useEffect } from "react";

function PageTitleUpdater() {
  const [text, setText] = useState("");
  useEffect(() => {
    document.title = text;
  }, [text]);

  return (
    <div className="mt-5">
      <h2>Page Title Updater</h2>
      <input
        type="text"
        className="form-control"
        placeholder="type any text..."
        value={text}
        onChange={(event) => setText(event.target.value)}
      />
    </div>
  );
}

export default PageTitleUpdater;
