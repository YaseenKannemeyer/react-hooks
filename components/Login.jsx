import React, { useContext } from "react";
import { AppContext } from "../hooks/ContextTutorial";

function Login() {
  const { setUsername } = useContext(AppContext);

  return (
    <div>
      <input
        onChange={(event) => {
          setUsername(event.target.value);
        }}
        className="border-2 p-2 m-4"
      />
    </div>
  );
}

export default Login;
