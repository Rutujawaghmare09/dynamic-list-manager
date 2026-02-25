import { useState } from "react";

function AddItemForm({ onAdd, items }) {
  const [input, setInput] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const trimmed = input.trim();

    if (!trimmed) {
      setError("Item cannot be empty.");
      return;
    }

    const isDuplicate = items.some(
      (item) => item.text.toLowerCase() === trimmed.toLowerCase()
    );

    if (isDuplicate) {
      setError("Duplicate items are not allowed.");
      return;
    }

    onAdd(trimmed);
    setInput("");
    setError("");
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Enter item..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <button type="submit">Add</button>

      {error && <span className="error">{error}</span>}
    </form>
  );
}

export default AddItemForm;