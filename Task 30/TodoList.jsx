function TodoList() {
  const todos = [
    { id: 1, text: "Finish project", completed: true },
    { id: 2, text: "Read All Mails", completed: false },
    { id: 3, text: "Complete report", completed: true },
    { id: 4, text: "join the meeting", completed: true },
  ];
  const completedTodos = todos.filter((todo) => todo.completed === true);
  const todoItems = todos.map((todo) => (
    <li
      key={todo.id}
      className={`list-group-item ${todo.completed ? "text-decoration-line-through" : ""}`}
    >
      {todo.text}
    </li>
  ));

  return (
    <div className="mt-5">
      <h2>Todo List</h2>
      <button
        className="btn btn-primary mb-3"
        onClick={() => console.log(completedTodos)}
      >
        Show completed
      </button>

      <ul className="list-group">{todoItems}</ul>
    </div>
  );
}

export default TodoList;
