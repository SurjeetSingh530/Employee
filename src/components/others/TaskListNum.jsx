import React, { useContext, useMemo } from "react";
import { AuthContext } from "../../context/AuthProvider";

const TaskListNum = () => {
  const auth = useContext(AuthContext);
  const user = auth?.currentUser;

  const counts = useMemo(() => {
    let newCount = 0;
    let activeCount = 0;
    let completedCount = 0;
    let failedCount = 0;

    const employees = auth?.employees || [];

    const consider =
      user?.role === "employee"
        ? employees.filter((e) => e.id === user.id)
        : employees;

    consider.forEach((e) => {
      (e.tasks || []).forEach((t) => {
        if (t.newTask) newCount += 1;
        if (t.active) activeCount += 1;
        if (t.completed) completedCount += 1;
        if (t.failed) failedCount += 1;
      });
    });

    return { newCount, activeCount, completedCount, failedCount };
  }, [auth?.employees, user?.id, user?.role]);

  return (
    <div className="flex mt-10 justify-between gap-5 screen">
      <div className=" rounded-xl  w-[45%] py-6 px-9 bg-red-400">
        <h2 className="text-3xl font-semibold">{counts.newCount}</h2>
        <h3 className="text-xl font-medium ">New Task</h3>
      </div>

      <div className=" rounded-xl  w-[45%] py-6 px-9 bg-yellow-400">
        <h2 className="text-3xl font-semibold">{counts.activeCount}</h2>
        <h3 className="text-xl font-medium ">Active</h3>
      </div>

      <div className=" rounded-xl  w-[45%] py-6 px-9 bg-blue-400">
        <h2 className="text-3xl font-semibold">{counts.completedCount}</h2>
        <h3 className="text-xl font-medium ">Completed</h3>
      </div>

      <div className=" rounded-xl  w-[45%] py-6 px-9 bg-green-400">
        <h2 className="text-3xl font-semibold">{counts.failedCount}</h2>
        <h3 className="text-xl font-medium ">Failed</h3>
      </div>
    </div>
  );
};

export default TaskListNum;
