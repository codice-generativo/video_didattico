import React from "react";
import { useCurrentFrame, interpolate, spring, useVideoConfig } from "remotion";
import { SceneWrapper } from "../components/SceneWrapper";
import { SectionTitle } from "../components/SectionTitle";
import { BulletPoint } from "../components/BulletPoint";

export const Scene04_Abundance: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const DURATION = 420;

  // Animated percentage bar
  const barWidth = interpolate(frame, [30, 80], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const percentOpacity = interpolate(frame, [80, 100], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <SceneWrapper
      background="radial-gradient(ellipse at bottom, #1b3a2d 0%, #0d2818 50%, #081c15 100%)"
      durationInFrames={DURATION}
    >
      <SectionTitle
        title="Abbondanza in Natura"
        subtitle="5\u00B0 elemento pi\u00F9 abbondante nella crosta terrestre"
        accentColor="#66BB6A"
      />

      {/* Percentage bar */}
      <div
        style={{
          width: "80%",
          marginTop: 10,
          marginBottom: 30,
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginBottom: 10,
          }}
        >
          <span style={{ color: "#A5D6A7", fontSize: 24, fontFamily: "'Segoe UI', sans-serif" }}>
            Crosta terrestre
          </span>
          <span style={{ color: "#66BB6A", fontSize: 28, fontWeight: 700, fontFamily: "monospace", opacity: percentOpacity }}>
            ~4%
          </span>
        </div>
        <div
          style={{
            width: "100%",
            height: 16,
            backgroundColor: "rgba(102,187,106,0.15)",
            borderRadius: 8,
            overflow: "hidden",
          }}
        >
          <div
            style={{
              width: `${barWidth}%`,
              height: "100%",
              background: "linear-gradient(90deg, #43A047, #66BB6A, #81C784)",
              borderRadius: 8,
              boxShadow: "0 0 15px rgba(102,187,106,0.4)",
            }}
          />
        </div>
        <div style={{ color: "#78909C", fontSize: 20, marginTop: 6, fontFamily: "'Segoe UI', sans-serif" }}>
          <span style={{ opacity: percentOpacity }}>3\u00B0 metallo per abbondanza</span>
        </div>
      </div>

      {/* Minerals list */}
      <div style={{ width: "80%", marginTop: 10 }}>
        <BulletPoint
          text="Calcite e aragonite (rocce calcaree)"
          delay={90}
          icon="\u25B6"
          accentColor="#66BB6A"
          fontSize={32}
        />
        <BulletPoint
          text="Gesso, anidrite, dolomite, feldspati, apatite"
          delay={120}
          icon="\u25B6"
          accentColor="#66BB6A"
          fontSize={32}
        />
        <BulletPoint
          text="Presente nell'acqua di mare (ioni Ca\u00B2\u207A)"
          delay={150}
          icon="\u25B6"
          accentColor="#66BB6A"
          fontSize={32}
        />
        <BulletPoint
          text="Contribuisce alla &quot;durezza&quot; dell'acqua dolce"
          delay={180}
          icon="\u25B6"
          accentColor="#66BB6A"
          fontSize={32}
        />
      </div>
    </SceneWrapper>
  );
};
