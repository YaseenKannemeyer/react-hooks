import React, { useContext } from "react";
import { AppContext } from "../hooks/ContextTutorial";

function Login() {
  const { setUsername } = useContext(AppContext);

  return (
    <div className="flex flex-col items-center">
      <input
        onChange={(event) => {
          setUsername(event.target.value);
        }}
        placeholder="Enter username..."
        className="border px-4 py-2"
      />
    </div>
  );
}

export default Login;
