import { useState } from "react";

function TextPreviewTask() {

  // Store the text entered by the user
  const [text, setText] = useState("");

  const maxLength = 100;

  // Handle input changes
  function handleChange(event) {
    setText(event.target.value);
  }

  // Clear the input
  function clearText() {
    setText("");
  }

  return (
    <div className="text-container">

      <h3>Enter Your Text</h3>

      <textarea
        value={text}
        onChange={handleChange}
        maxLength={maxLength}
        placeholder="Start typing here..."
        rows={4}
      />

      <p>
        Characters: {text.length}/{maxLength}
      </p>

      <p>
        Remaining: {maxLength - text.length}
      </p>

      <button onClick={clearText}>
        Clear
      </button>

      <h3>Live Preview</h3>

      <div className="preview-box">
        {text || "Your text preview will appear here."}
      </div>

    </div>
  );
}

export default TextPreviewTask;