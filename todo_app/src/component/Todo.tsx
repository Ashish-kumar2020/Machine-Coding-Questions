import { useState } from "react";

const userTaskDetails = [
  {
    id: 1,
    title: "This is task 1",
  },
  {
    id: 2,
    title: "This is task 2",
  },
];

const Todo = () => {
  const [userTask, setUserTask] = useState("");
  const [taskDetails, setTaskDetails] = useState(userTaskDetails);
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState(0);

  const handleAddTask = () => {
    console.log("clicked");
    const id = Date.now();

    const task = {
      id,
      title: userTask,
    };

    setTaskDetails((prev) => [...prev, task]);

    setUserTask("");
  };

  const handleDeleteTask = (id: number) => {
    setTaskDetails(taskDetails.filter((taskId) => taskId.id !== id));
  };

  const handleEditTask = (id: number) => {
    setIsEditing(true);
    const editedTaskId = taskDetails.find((taskId) => taskId.id === id);
    if (!editedTaskId) return;
    console.log(editedTaskId);
    setEditingId(editedTaskId.id);
    setUserTask(editedTaskId.title);
  };

  const handleSaveTask = () => {
    
  };

  return (
    <div>
      <input
        type="text"
        placeholder="Enter your task...."
        value={userTask}
        onChange={(e) => setUserTask(e.target.value)}
      />

      <button onClick={isEditing ? handleSaveTask : handleAddTask}>
        {isEditing ? "Update Task" : "Add Task"}
      </button>

      <div>
        {taskDetails.map((task) => (
          <div key={task.id}>
            <li>{task.title}</li>

            <button onClick={() => handleDeleteTask(task.id)}>
              Delete Todo
            </button>

            {editingId === task.id ? (
              <button onClick={handleSaveTask}>Save</button>
            ) : (
              <button onClick={() => handleEditTask(task.id)}>Edit</button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Todo;
