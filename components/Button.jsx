import React, { forwardRef, useImperativeHandle, useState } from "react";

const Button = forwardRef((props, ref) => {
  const [toggle, setToggle] = useState(false);

  useImperativeHandle(ref, () => ({
    alterToggle() {
      setToggle(!toggle);
    },
  }));

  return (
    <div className="flex flex-col items-center gap-2">
      <button className="border px-4 py-2">Button From Child</button>
      {toggle && <span>Toggle</span>}
    </div>
  );
});

export default Button;
