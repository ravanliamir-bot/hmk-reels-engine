import React from "react";
import { Composition } from "remotion";
import {
  EP21_FPS,
  EP21_TOTAL_FRAMES,
  Ep21_SaviorComplex,
} from "./Ep21_SaviorComplex";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="HmkV2-SaviorComplex"
        component={Ep21_SaviorComplex}
        durationInFrames={EP21_TOTAL_FRAMES}
        fps={EP21_FPS}
        width={1080}
        height={1920}
      />
    </>
  );
};
