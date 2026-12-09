import { useState } from "react";

export function NewTodoForm({ addTodo }) {
  const [assigned, setAssigned] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (assigned.trim() && description.trim()) {
      addTodo(assigned.trim(), description.trim());

      setAssigned("");
      setDescription("");
    }
  };

  return (
    <div>
      <h3>Add New Todo</h3>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Assigned</label>
          <input
            type="text"
            required
            value={assigned}
            onChange={(e) => setAssigned(e.target.value)}
          />
        </div>
        <div>
          <label>Description</label>
          <textarea
            row={3}
            required
            value={description}
            onChange={(e) => setDescription(e.target.value)}></textarea>
        </div>
        <button type="submit">Add Todo</button>
      </form>
    </div>
  );
}
