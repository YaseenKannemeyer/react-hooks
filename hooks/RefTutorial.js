import React, { useRef } from "react";

function RefTutorial() {
  const inputRef = useRef(null);

  const onClick = () => {
    inputRef.current.focus();
    inputRef.current.value = "";
  };

  return (
    <div className="flex flex-col m-10 align-center justify-center">
      <h1>Yaseen</h1>
      <input
        placeholder="enter name..."
        className="border-2 p-2 m-4"
        ref={inputRef}
      />
      <button onClick={onClick} className="border-2 p-1">
        Change Name
      </button>
    </div>
  );
}

export default RefTutorial;
