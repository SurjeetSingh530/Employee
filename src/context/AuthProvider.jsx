import React, { createContext, useEffect, useState } from "react";
import {
  getLocalStorage,
  setLocalStorage as seedLocalStorage,
} from "../utils/localStorage";

export const AuthContext = createContext();

const AuthProvider = ({ children }) => {
  const [employees, setEmployees] = useState([]);
  const [adminData, setAdminData] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    // seed only if not present
    if (!localStorage.getItem("Employe") || !localStorage.getItem("admin")) {
      seedLocalStorage();
    }

    const data = getLocalStorage();

    setEmployees(data.employees || []);
    setAdminData(data.adminData || []);
  }, []);

  const persist = (nextEmployees, nextAdmin) => {
    localStorage.setItem("Employe", JSON.stringify(nextEmployees));
    localStorage.setItem("admin", JSON.stringify(nextAdmin || adminData));
  };

  const login = (email, password) => {
    const employee = employees.find(
      (e) => e.email === email && e.pass === password,
    );
    if (employee) {
      setCurrentUser({
        role: "employee",
        id: employee.id,
        email: employee.email,
      });
      return true;
    }

    const admin = adminData.find(
      (a) => a.email === email && a.pass === password,
    );
    if (admin) {
      setCurrentUser({ role: "admin", id: admin.id, email: admin.email });
      return true;
    }

    return false;
  };

  const logout = () => {
    setCurrentUser(null);
  };

  const addTask = (employeeEmail, task) => {
    const idx = employees.findIndex((e) => e.email === employeeEmail);
    if (idx === -1) return false;
    const next = JSON.parse(JSON.stringify(employees));
    next[idx].tasks.unshift(task);
    setEmployees(next);
    persist(next);
    return true;
  };

  const deleteTask = (employeeId, taskIndex) => {
    const idx = employees.findIndex((e) => e.id === employeeId);
    if (idx === -1) return false;
    const next = JSON.parse(JSON.stringify(employees));
    next[idx].tasks.splice(taskIndex, 1);
    setEmployees(next);
    persist(next);
    return true;
  };

  const completeTask = (employeeId, taskIndex) => {
    const idx = employees.findIndex((e) => e.id === employeeId);
    if (idx === -1) return false;
    const next = JSON.parse(JSON.stringify(employees));
    const task = next[idx].tasks[taskIndex];
    if (!task) return false;
    task.completed = true;
    task.active = false;
    task.newTask = false;
    setEmployees(next);
    persist(next);
    return true;
  };

  return (
    <AuthContext.Provider
      value={{
        employees,
        adminData,
        currentUser,
        login,
        logout,
        addTask,
        deleteTask,
        completeTask,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
