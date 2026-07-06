import React, { useContext } from "react";
import { AuthContext } from "../../context/AuthProvider";

const TaskList = () => {
  const auth = useContext(AuthContext);
  const user = auth?.currentUser;

  if (!user || user.role !== "employee") {
    return <div className="mt-10 text-gray-300">No tasks available</div>;
  }

  const emp = auth.employees.find((e) => e.id === user.id);
  if (!emp) return <div className="mt-10 text-gray-300">No tasks found</div>;

  return (
    <div className="mt-10 grid gap-4">
      {emp.tasks.map((task, idx) => (
        <div
          key={idx}
          className="p-5 rounded-xl bg-gray-700 flex justify-between items-start"
        >
          <div>
            <h3 className="text-lg font-semibold">{task.taskTitle}</h3>
            <p className="text-sm">{task.taskDescription}</p>
            <p className="text-xs text-gray-400">{task.taskDate}</p>
          </div>

          <div className="flex flex-col gap-2">
            {!task.completed && (
              <button
                onClick={() => auth.completeTask(emp.id, idx)}
                className="bg-green-600 text-white px-3 py-1 rounded"
              >
                Complete
              </button>
            )}

            <button
              onClick={() => auth.deleteTask(emp.id, idx)}
              className="bg-red-600 text-white px-3 py-1 rounded"
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default TaskList;
