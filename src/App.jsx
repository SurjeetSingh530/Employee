import React, { useContext } from "react";
import Login from "./components/Auth/login";
import EmployeeDashboard from "./components/Dashboard/EmployeeDashboard";
import AdminDashboard from "./components/Dashboard/AdminDashboard";
import { AuthContext } from "./context/AuthProvider";

const App = () => {
  const auth = useContext(AuthContext);

  if (!auth) return null;

  const { currentUser, login } = auth;

  return (
    <>
      {!currentUser && <Login handleLogin={login} />}

      {currentUser?.role === "employee" && <EmployeeDashboard />}

      {currentUser?.role === "admin" && <AdminDashboard />}
    </>
  );
};

export default App;
