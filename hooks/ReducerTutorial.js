import React, { useReducer } from "react";

const reducer = (state, action) => {
  switch (action.type) {
    case "INCREMENT":
      return { count: state.count + 1, showText: state.showText };
    case "toggleShowText":
      return { count: state.count, showText: !state.showText };
    default:
      return state;
  }
};

const ReducerTutorial = () => {
  const [state, dispatch] = useReducer(reducer, { count: 0, showText: true });

  return (
    <>
      <h1 className="text-xl flex justify-center items-center">
        ReducerTutorial
      </h1>
      <div className="flex justify-center items-center mb-10 ">
        <div className="flex">
          <div className="flex flex-col items-center gap-4">
            <h1 className="text-2xl">{state.count}</h1>

            <button
              onClick={() => {
                dispatch({ type: "INCREMENT" });
                dispatch({ type: "toggleShowText" });
              }}
              className="border px-4 py-2"
            >
              Click here
            </button>

            {state.showText && (
              <p className="text-center max-w-xs">
                This is some text that can be toggled.
              </p>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default ReducerTutorial;
