import React, { useState } from "react";

const StateTutorial = () => {
  const [counter, setCounter] = useState(0);
  const [inputValue, setInputValue] = useState("Yaseen");

  const increment = () => {
    setCounter(counter + 1);
  };

  let onChange = (event) => {
    const newValue = event.target.value;
    setInputValue(newValue);
  };

  return (
    <>
      <h1 className="text-xl flex justify-center items-center mt-2">
        StateTutorial
      </h1>
      <div className="flex justify-center items-center mb-10">
        <div className="flex gap-12">
          {/* Counter Section */}
          <div className="flex flex-row items-center">
            <p className="text-xl m-3">{counter}</p>
            <button onClick={increment} className="border px-4 py-2">
              Increment
            </button>
          </div>

          {/* Input Section */}
          <div className="flex flex-row items-center">
            <input
              placeholder="enter something..."
              onChange={onChange}
              className="border px-4 py-2 m-3"
            />
            <p className="m-3">{inputValue}</p>
          </div>
        </div>
      </div>
    </>
  );
};

export default StateTutorial;
