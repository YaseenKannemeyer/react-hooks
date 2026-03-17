import React, { forwardRef, useImperativeHandle, useState } from "react";

const Button = forwardRef((props, ref) => {
  const [toggle, setToggle] = useState(false);

  useImperativeHandle(ref, () => ({
    alterToggle() {
      setToggle(!toggle);
    },
  }));
  return (
    <>
      <button className="border-2 p-2 m-4">Button From Child</button>
      {toggle && <span>Toggle</span>}
    </>
  );
});

export default Button;
