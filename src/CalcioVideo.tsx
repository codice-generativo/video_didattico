import React from "react";
import { Sequence, useCurrentFrame } from "remotion";
import { Scene01_Intro } from "./scenes/Scene01_Intro";
import { Scene02_Etymology } from "./scenes/Scene02_Etymology";
import { Scene03_PhysicalProperties } from "./scenes/Scene03_PhysicalProperties";
import { Scene04_Abundance } from "./scenes/Scene04_Abundance";
import { Scene05_Isotopes } from "./scenes/Scene05_Isotopes";
import { Scene06_BiologicalRole } from "./scenes/Scene06_BiologicalRole";
import { Scene07_DailyLife } from "./scenes/Scene07_DailyLife";
import { Scene08_IndustrialUse } from "./scenes/Scene08_IndustrialUse";
import { Scene09_Nutrition } from "./scenes/Scene09_Nutrition";
import { Scene10_CallToAction } from "./scenes/Scene10_CallToAction";

// Total: 3600 frames = 120 seconds at 30fps
// Scene breakdown:
//   1. Intro:              0-300    (10s)
//   2. Etymology:        300-540    (8s)
//   3. Physical Props:   540-900   (12s)
//   4. Abundance:        900-1320  (14s)
//   5. Isotopes:        1320-1560   (8s)
//   6. Biological Role: 1560-2100  (18s)
//   7. Daily Life:      2100-2460  (12s)
//   8. Industrial Use:  2460-2760  (10s)
//   9. Nutrition:       2760-3240  (16s)
//  10. Call to Action:  3240-3600  (12s)

export const CalcioVideo: React.FC = () => {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        backgroundColor: "#000814",
        position: "relative",
      }}
    >
      <Sequence from={0} durationInFrames={300} name="Intro">
        <Scene01_Intro />
      </Sequence>

      <Sequence from={300} durationInFrames={240} name="Etimologia">
        <Scene02_Etymology />
      </Sequence>

      <Sequence from={540} durationInFrames={360} name="Proprieta Fisiche">
        <Scene03_PhysicalProperties />
      </Sequence>

      <Sequence from={900} durationInFrames={420} name="Abbondanza in Natura">
        <Scene04_Abundance />
      </Sequence>

      <Sequence from={1320} durationInFrames={240} name="Isotopi">
        <Scene05_Isotopes />
      </Sequence>

      <Sequence from={1560} durationInFrames={540} name="Ruolo Biologico">
        <Scene06_BiologicalRole />
      </Sequence>

      <Sequence from={2100} durationInFrames={360} name="Vita Quotidiana">
        <Scene07_DailyLife />
      </Sequence>

      <Sequence from={2460} durationInFrames={300} name="Uso Industriale">
        <Scene08_IndustrialUse />
      </Sequence>

      <Sequence from={2760} durationInFrames={480} name="Ruolo Nutrizionale">
        <Scene09_Nutrition />
      </Sequence>

      <Sequence from={3240} durationInFrames={360} name="Call to Action">
        <Scene10_CallToAction />
      </Sequence>
    </div>
  );
};
