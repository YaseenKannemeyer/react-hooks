import React, { use, useRef } from "react";
import Button from "../components/Button";

function ImperativeHandle() {
  const buttonRef = useRef(null);
  return (
    <div>
      <buttom
        onClick={() => buttonRef.current.alterToggle()}
        className="border-2 p-2 m-4"
      >
        Button From Parent
      </buttom>
      <Button ref={buttonRef} />
    </div>
  );
}

export default ImperativeHandle;
