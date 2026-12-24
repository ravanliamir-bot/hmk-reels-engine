import React from "react";
import { Composition, Still } from "remotion";
import {
  EP21_FPS,
  EP21_TOTAL_FRAMES,
  Ep21_SaviorComplex,
  type Ep21Props,
} from "./Ep21_SaviorComplex";
import { HmkCoverStill } from "./HmkCoverStill";

type RootCompProps = Ep21Props & Record<string, unknown>;

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition<any, RootCompProps>
        id="HmkV2-SaviorComplex"
        component={Ep21_SaviorComplex}
        durationInFrames={EP21_TOTAL_FRAMES}
        fps={EP21_FPS}
        width={1080}
        height={1920}
        defaultProps={{}}
        calculateMetadata={({ props }) => {
          const dur = (props as Ep21Props)?.alignedData?.audioDurationSec;
          if (typeof dur === "number" && dur > 1) {
            return {
              durationInFrames: Math.ceil(dur * EP21_FPS),
            };
          }
          return { durationInFrames: EP21_TOTAL_FRAMES };
        }}
      />
      <Still
        id="HmkCoverStill"
        component={HmkCoverStill}
        width={1080}
        height={1920}
      />
    </>
  );
};
