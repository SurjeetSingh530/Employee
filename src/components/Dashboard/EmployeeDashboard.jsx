import React from "react";
import Header from "../others/Header";
import TaskListNum from "../others/TaskListNum";
import TaskList from "../Tasklist/TaskList";

const EmployeeDashboard = ({ data }) => {
  console.log(data);
  return (
    <div className="p-10 bg-[#1c1c1cd5] h-screen">
      <Header />
      <TaskListNum />
      <TaskList />
    </div>
  );
};

export default EmployeeDashboard;
