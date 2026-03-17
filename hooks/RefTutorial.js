import React, { useRef } from "react";

function RefTutorial() {
  const inputRef = useRef(null);
  const headingRef = useRef(null);

  const onClick = () => {
    headingRef.current.innerText = inputRef.current.value;
    inputRef.current.value = "";
    inputRef.current.focus();
  };

  return (
    <>
      <h1 className="text-xl flex justify-center items-center">RefTutorial</h1>
      <div className="flex justify-center items-center mb-10">
        <div className="flex">
          <div className="flex flex-col items-center gap-4">
            <h1 ref={headingRef} className="text-xl">
              Yaseen
            </h1>

            <input
              placeholder="enter name..."
              className="border px-4 py-2"
              ref={inputRef}
            />

            <button onClick={onClick} className="border px-4 py-1">
              Change Name
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default RefTutorial;
