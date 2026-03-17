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
    <div className="flex justify-center items-center m-10">
      <div className="flex">
        <div className="flex flex-col items-center gap-4">
          <h1 className="text-xl">LayoutEffectTutorial</h1>

          <input
            ref={inputRef}
            placeholder="Type something..."
            className="border px-4 py-2"
          />
        </div>
      </div>
    </div>
  );
}

export default LayoutEffectTutorial;
