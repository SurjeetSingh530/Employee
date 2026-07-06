import React, { useState, useContext } from "react";
import { AuthContext } from "../../context/AuthProvider";

const CreateTask = () => {
  const auth = useContext(AuthContext);
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [assignTo, setAssignTo] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");

  const submit = (e) => {
    e.preventDefault();
    if (!title || !date || !assignTo) return;

    const task = {
      active: true,
      newTask: true,
      completed: false,
      failed: false,
      taskTitle: title,
      taskDescription: description,
      taskDate: date,
      category,
    };

    const ok = auth?.addTask(assignTo, task);
    if (!ok) {
      alert("Unable to add task - check assignee email");
      return;
    }

    setTitle("");
    setDate("");
    setAssignTo("");
    setCategory("");
    setDescription("");
  };

  return (
    <div className="p-5 bg-[#1c1c1c] mt-7 rounded">
      <form onSubmit={submit} className="flex justify-between gap-10">
        <div className="w-[45%] flex flex-col gap-5">
          <div>
            <h3 className="text-sm text-gray-300 mb-1">Task Title</h3>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="text-sm py-2 px-3 w-full rounded outline-none bg-transparent border"
              type="text"
              placeholder="Make a UI Design"
              required
            />
          </div>

          <div>
            <h3 className="text-sm text-gray-300 mb-1">Date</h3>
            <input
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="text-sm py-2 px-3 w-full rounded outline-none bg-transparent border"
              type="date"
              required
            />
          </div>

          <div>
            <h3 className="text-sm text-gray-300 mb-1">Assign To (email)</h3>
            <input
              value={assignTo}
              onChange={(e) => setAssignTo(e.target.value)}
              className="text-sm py-2 px-3 w-full rounded outline-none bg-transparent border"
              type="email"
              placeholder="employee1@example.com"
              required
            />
          </div>

          <div>
            <h3 className="text-sm text-gray-300 mb-1">Category</h3>
            <input
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="text-sm py-2 px-3 w-full rounded outline-none bg-transparent border"
              type="text"
              placeholder="Design, Dev, etc."
            />
          </div>
        </div>

        <div className="w-[50%] flex flex-col">
          <h3 className="text-sm text-gray-300 mb-1">Description</h3>

          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full h-60 text-sm py-2 px-4 rounded outline-none bg-transparent border"
            rows="10"
          />

          <button
            type="submit"
            className="bg-emerald-500 py-3 px-5 rounded text-sm mt-4 hover:bg-emerald-600"
          >
            Submit
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateTask;
