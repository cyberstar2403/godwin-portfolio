"use client";

import type { MouseEvent } from "react";

export function ReplayIntro() {
  function play(event: MouseEvent<HTMLButtonElement>) {
    const hero = event.currentTarget.closest(".hero");
    for (const animation of hero?.getAnimations({ subtree: true }) ?? []) {
      if (!("animationName" in animation)) continue;
      animation.currentTime = 0;
      animation.play();
    }
  }

  return (
    <button type="button" className="hero-replay" onClick={play}>
      <span aria-hidden="true">↻</span>
      Replay intro
    </button>
  );
}
