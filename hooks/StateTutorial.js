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
    <div className="flex flex-col m-10 align-center justify-center">
      {counter}
      <button onClick={increment} className="border-2 p-2 m-4">
        Increment
      </button>

      <div>
        <input
          placeholder="enter something..."
          onChange={onChange}
          className="border-2 p-2 m-4"
        />
        {inputValue}
      </div>
    </div>
  );
};

export default StateTutorial;
