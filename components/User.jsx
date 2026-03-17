import React, { useContext } from "react";
import { AppContext } from "../hooks/ContextTutorial";

function User() {
  const { username } = useContext(AppContext);

  return (
    <div className="flex flex-col items-center">
      <h1 className="text-lg">User: {username}</h1>
    </div>
  );
}

export default User;
