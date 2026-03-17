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
    <div className="flex flex-col m-10 align-center justify-center">
      EffectTutorial
      <h1>{data}</h1>
      <h1>{count}</h1>
      <button onClick={() => setCount(count + 1)} className="border-2 p-2 m-4">
        Click
      </button>
    </div>
  );
}

export default EffectTutorial;
