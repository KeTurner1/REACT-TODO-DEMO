import "./App.css";
import { TodoTable } from "./components/TodoTable";
import { NewTodoForm } from "./components/NewTodoForm";
import { useState } from "react";

function App() {
  const initialTodos = [
    {
      rowNumber: 1,
      rowDescription: "Feed puppy",
      rowAssignedTo: "User one",
    },
    {
      rowNumber: 2,
      rowDescription: "Water plants",
      rowAssignedTo: "User two",
    },
    {
      rowNumber: 3,
      rowDescription: "Make dinner",
      rowAssignedTo: "User one",
    },
    {
      rowNumber: 4,
      rowDescription: "Clean house",
      rowAssignedTo: "User two",
    },
    {
      rowNumber: 5,
      rowDescription: "Get haircut",
      rowAssignedTo: "User one",
    },
  ];
  const [showForm, setShowForm] = useState(false);
  const [todos, setTodos] = useState(initialTodos);

  const addTodo = (assigned, description) => {
    const newRowNumber =
      todos.length > 0 ? todos[todos.length - 1].rowNumber + 1 : 1;

    const newTodo = {
      rowNumber: newRowNumber,
      rowDescription: description,
      rowAssignedTo: assigned,
    };
    setTodos([...todos, newTodo]);
  };

  const deleteTodo = (deleteTodoRowNumber) => {
    const filtered = todos.filter(
      (todo) => todo.rowNumber !== deleteTodoRowNumber,
    );
    setTodos(filtered);
  };

  return (
    <div className="full-table">
      <div>
        <div>Your Todos</div>
        <div>
          <TodoTable todos={todos} deleteTodo={deleteTodo} />
          <button onClick={() => setShowForm(!showForm)}>
            {showForm ? "Hide Form" : "Add Todo"}
          </button>
        </div>
        {showForm && <NewTodoForm addTodo={addTodo} />}
      </div>
    </div>
  );
}

export default App;
