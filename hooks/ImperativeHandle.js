import React, { useRef } from "react";
import Button from "../components/Button";

function ImperativeHandle() {
  const buttonRef = useRef(null);

  return (
    <div className="flex justify-center items-center m-10">
      <div className="flex">
        <div className="flex flex-col items-center gap-4">
          <h1 className="text-xl">ImperativeHandleTutorial</h1>

          <button
            onClick={() => buttonRef.current.alterToggle()}
            className="border px-4 py-2"
          >
            Button From Parent
          </button>

          <Button ref={buttonRef} />
        </div>
      </div>
    </div>
  );
}

export default ImperativeHandle;
