import React, { useEffect, useState } from "react";
import axios from "axios";

function EffectTutorial() {
  const [data, setData] = useState("");
  const [count, setCount] = useState(0);

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/comments")
      .then((response) => {
        setData(response.data[0].email);
        console.log(response.data[0].email);
      });
  }, []);

  return (
    <div className="flex justify-center items-center m-10">
      <div className="flex">
        <div className="flex flex-col items-center gap-4">
          <h1 className="text-xl">EffectTutorial</h1>

          <h1 className="text-center max-w-xs break-all">{data}</h1>

          <h1 className="text-2xl">{count}</h1>

          <button
            onClick={() => setCount(count + 1)}
            className="border px-4 py-2"
          >
            Click
          </button>
        </div>
      </div>
    </div>
  );
}

export default EffectTutorial;
