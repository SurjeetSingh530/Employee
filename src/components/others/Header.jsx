import React, { useContext } from "react";
import { AuthContext } from "../../context/AuthProvider";

const Header = () => {
  const auth = useContext(AuthContext);

  const name = auth?.currentUser?.email || "User";

  return (
    <div className="flex items-end justify-between">
      <h1 className="text-2xl">
        Hello <br />
        <span className="text-3xl font-semibold">{name}</span>
      </h1>

      <button
        onClick={() => auth?.logout()}
        className="bg-red-600 text-white px-5 py-2 rounded-se-sm"
      >
        Log out
      </button>
    </div>
  );
};

export default Header;
