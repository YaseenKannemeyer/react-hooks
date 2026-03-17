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
    <div className="flex justify-center items-center m-10">
      <div className="flex">
        <div className="flex flex-col items-center gap-4">
          <h1 className="text-xl">CallBackTutorial</h1>

          <Child returnComment={returnComment} />

          <button
            onClick={() => setToggle(!toggle)}
            className="border px-4 py-2"
          >
            Toggle
          </button>

          {toggle && <h1>toggle</h1>}
        </div>
      </div>
    </div>
  );
}
