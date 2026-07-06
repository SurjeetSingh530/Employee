import React, { useContext } from "react";
import { AuthContext } from "../../context/AuthProvider";

const AllTask = () => {
  const auth = useContext(AuthContext);

  return (
    <div className="bg-[#1c1c1c] p-5 rounded mt-5 h-96 overflow-auto">
      {auth?.employees?.map((emp) => (
        <div key={emp.id} className="mb-4">
          <h4 className="text-sm text-gray-300 mb-2">{emp.email}</h4>
          {emp.tasks && emp.tasks.length > 0 ? (
            emp.tasks.map((task, i) => (
              <div
                key={i}
                className="bg-gray-700 mb-2 py-2 px-4 rounded flex items-center justify-between"
              >
                <div>
                  <h3 className="font-semibold">{task.taskTitle}</h3>
                  <p className="text-sm">{task.taskDescription}</p>
                  <p className="text-xs text-gray-400">{task.taskDate}</p>
                </div>

                <div className="flex gap-2">
                  {!task.completed && (
                    <button
                      onClick={() => auth.completeTask(emp.id, i)}
                      className="bg-green-600 text-white px-3 py-1 rounded"
                    >
                      Complete
                    </button>
                  )}

                  <button
                    onClick={() => auth.deleteTask(emp.id, i)}
                    className="bg-red-600 text-white px-3 py-1 rounded"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          ) : (
            <p className="text-sm text-gray-400">No tasks</p>
          )}
        </div>
      ))}
    </div>
  );
};

export default AllTask;
