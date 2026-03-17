import React, { useLayoutEffect, useEffect, use } from "react";

function LayoutEffectTutorial() {
  useLayoutEffect(() => {
    // This will run after the DOM is updated and layout is calculated
  }, []);

  useEffect(() => {
    // This will run after the component is rendered and painted on the screen
  }, []);

  return <div>LayoutEffectTutorial</div>;
}

export default LayoutEffectTutorial;
