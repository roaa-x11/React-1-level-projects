import TaskInput from "./TaskInput";

import TaskList from "./TaskList";

const tasks = [
  { id: 1, text: "study react" },
  { id: 2, text: "clean the room" },
  { id: 3, text: "go to the gym" },
];
function TaskManager() {
  return (
    <div className="mt-5">
      <h2 className="mt-4 mb-4">Task Manager</h2>
      <TaskInput />
      <TaskList tasks={tasks} />
    </div>
  );
}

export default TaskManager;
