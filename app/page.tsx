"use client";

import StateTutorial from "../hooks/StateTutorial";
import ReducerTutorial from "../hooks/ReducerTutorial";
import EffectTutorial from "../hooks/EffectTutorial";
import RefTutorial from "../hooks/RefTutorial";
import LayoutEffectTutorial from "../hooks/LayoutEffectTutorial";
import ImperativeTutorial from "../hooks/ImperativeHandle";
import ContextTutorial from "../hooks/ContextTutorial";
import MemoTutorial from "../hooks/MemoTutorial";

export default function Home() {
  return (
    <>
      <StateTutorial />
      <ReducerTutorial />
      <EffectTutorial />
      <RefTutorial />
      <LayoutEffectTutorial />
      <ImperativeTutorial />
      <ContextTutorial />
      <MemoTutorial />
    </>
  );
}
