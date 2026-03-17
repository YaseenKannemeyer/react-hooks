import { useCallback, useState } from "react";
import Child from "../components/Child";

export default function CallBackTutorial() {
  const [toggle, setToggle] = useState(false);
  const [data, setData] = useState("Yo, please star the repo!");

  const returnComment = useCallback(
    (name) => {
      return data + name;
    },
    [data],
  );

  return (
    <div className="border-2 p-2 m-4">
      <Child returnComment={returnComment} />

      <button
        onClick={() => {
          setToggle(!toggle);
        }}
      >
        {" "}
        Toggle
      </button>
      {toggle && <h1> toggle </h1>}
    </div>
  );
}
