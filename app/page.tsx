"use client";

import StateTutorial from "../hooks/StateTutorial";
import ReducerTutorial from "../hooks/ReducerTutorial";
import EffectTutorial from "../hooks/EffectTutorial";
import RefTutorial from "../hooks/RefTutorial";

export default function Home() {
  return (
    <>
      <StateTutorial />
      <ReducerTutorial />
      <EffectTutorial />
      <RefTutorial />
    </>
  );
}
