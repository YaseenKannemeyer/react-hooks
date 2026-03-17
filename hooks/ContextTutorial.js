import React, { useState, createContext } from "react";
import Login from "../components/Login";
import User from "../components/User";

export const AppContext = createContext(null);

function ContextTutorial() {
  const [username, setUsername] = useState("");

  return (
    <AppContext.Provider value={{ username, setUsername }}>
      <div className="flex justify-center items-center m-10">
        <div className="flex">
          <div className="flex flex-col items-center gap-4">
            <h1 className="text-xl">ContextTutorial</h1>

            <Login />
            <User />
          </div>
        </div>
      </div>
    </AppContext.Provider>
  );
}

export default ContextTutorial;
