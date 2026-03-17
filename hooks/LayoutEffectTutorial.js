import React, { useLayoutEffect, useEffect, useRef } from "react";

function LayoutEffectTutorial() {
  const inputRef = useRef(null);

  useLayoutEffect(() => {
    console.log(inputRef.current.value);
  }, []);

  useEffect(() => {
    inputRef.current.value = "HELLO";
  }, []);

  return (
    <div className="flex flex-col m-10 align-center justify-center">
      <input ref={inputRef} value="Yaseen" className="border-2 p-2 m-4" />
    </div>
  );
}

export default LayoutEffectTutorial;
