import { TodoRowItem } from "./TodoRowItem";

export function TodoTable(props) {
  return (
    <table>
      <thead>
        <tr>
          <th>#</th>
          <th>Description</th>
          <th>Assigned</th>
        </tr>
      </thead>
      <tbody>
        {props.todos.map((todo) => (
          <TodoRowItem
            key={todo.rowNumber}
            todo={todo}
            deleteTodo={props.deleteTodo}
          />
        ))}
      </tbody>
    </table>
  );
}
