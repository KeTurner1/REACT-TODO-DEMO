export function TodoRowItem(props) {
  return (
    <tr onClick={() => props.deleteTodo(props.todo.rowNumber)}>
      <td>{props.todo.rowNumber}</td>
      <td>{props.todo.rowDescription}</td>
      <td>{props.todo.rowAssignedTo}</td>
    </tr>
  );
}
