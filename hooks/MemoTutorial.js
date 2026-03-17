import axios from "axios";
import { useEffect, useState, useMemo } from "react";

export default function MemoTutorial() {
  const [data, setData] = useState(null);
  const [toggle, setToggle] = useState(false);

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/comments")
      .then((response) => {
        setData(response.data);
      });
  }, []);

  const findLongestName = (comments) => {
    if (!comments) return null;

    let longestName = "";
    for (let i = 0; i < comments.length; i++) {
      let currentName = comments[i].name;
      if (currentName.length > longestName.length) {
        longestName = currentName;
      }
    }

    console.log("THIS WAS COMPUTED");

    return longestName;
  };

  const getLongestName = useMemo(() => findLongestName(data), [toggle]);

  return (
    <div className="flex justify-center items-center m-10">
      <div className="flex">
        <div className="flex flex-col items-center gap-4">
          <h1 className="text-xl">MemoTutorial</h1>

          <div className="text-center max-w-xs break-all">{getLongestName}</div>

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
