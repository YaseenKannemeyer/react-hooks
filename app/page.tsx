"use client";

import StateTutorial from "../hooks/StateTutorial";
import ReducerTutorial from "../hooks/ReducerTutorial";
import EffectTutorial from "../hooks/EffectTutorial";

export default function Home() {
  return (
    <>
      <StateTutorial />
      <ReducerTutorial />
      <EffectTutorial />
    </>
  );
}
