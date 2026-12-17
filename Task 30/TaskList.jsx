function TaskList({ tasks }) {
  if (tasks.length === 0) {
    return (
      <div className="alert alert-info text-center" role="alert">
        No tasks yet.
      </div>
    );
  } else {
    const taskItems = tasks.map((task) => (
      <li
        key={task.id}
        className="list-group-item d-flex justify-content-between align-items-center"
      >
        {task.text}
        <button type="button" className="btn btn-danger btn-sm" onClick={() => console.log("Delete", task.id)}>
          Delete
        </button>
      </li>
    ));

    return <ul className="list-group">{taskItems}</ul>;
  }
}

export default TaskList;