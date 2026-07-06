import React, { useState } from "react";

const Login = ({ handleLogin }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const submitHandler = (e) => {
    e.preventDefault();

    handleLogin(email, password);

    setEmail("");
    setPassword("");
  };

  return (
    <div className="flex h-screen w-screen items-center justify-center">
      <div className="border-2 p-20 rounded-xl border-emerald-600">
        <form
          onSubmit={submitHandler}
          className="flex flex-col items-center justify-center"
        >
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="text-black outline-none border-2 border-emerald-600 text-xl py-3 px-5 rounded-full"
            type="email"
            placeholder="Enter your email"
            required
          />

          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="text-black outline-none mt-3 border-2 border-emerald-600 text-xl py-3 px-5 rounded-full"
            type="password"
            placeholder="Enter password"
            required
          />

          <button
            type="submit"
            className="mt-5 text-white border-2 bg-emerald-600 text-xl py-3 px-5 rounded-full"
          >
            Log In
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
