import React from "react";
import { interpolate, useCurrentFrame, spring, useVideoConfig } from "remotion";

export const PeriodicElement: React.FC<{
  delay?: number;
  size?: number;
}> = ({ delay = 0, size = 280 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scale = spring({
    frame: frame - delay,
    fps,
    config: { damping: 12, stiffness: 100 },
  });

  const glowIntensity = interpolate(
    Math.sin((frame - delay) * 0.05),
    [-1, 1],
    [15, 35],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <div
      style={{
        transform: `scale(${scale})`,
        width: size,
        height: size,
        border: "4px solid #4FC3F7",
        borderRadius: 16,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(135deg, rgba(79,195,247,0.15), rgba(79,195,247,0.05))",
        boxShadow: `0 0 ${glowIntensity}px rgba(79,195,247,0.5)`,
        position: "relative",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 14,
          left: 18,
          fontSize: 24,
          color: "#4FC3F7",
          fontFamily: "monospace",
          fontWeight: 700,
        }}
      >
        20
      </div>
      <div
        style={{
          fontSize: size * 0.42,
          fontWeight: 900,
          color: "#FFFFFF",
          fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
          letterSpacing: 2,
        }}
      >
        Ca
      </div>
      <div
        style={{
          fontSize: 22,
          color: "#B0BEC5",
          fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
          fontWeight: 600,
          marginTop: -4,
        }}
      >
        Calcio
      </div>
      <div
        style={{
          fontSize: 18,
          color: "#78909C",
          fontFamily: "monospace",
          marginTop: 4,
        }}
      >
        40.078
      </div>
      <div
        style={{
          position: "absolute",
          top: 14,
          right: 18,
          fontSize: 16,
          color: "#78909C",
          fontFamily: "monospace",
        }}
      >
        Gruppo 2
      </div>
    </div>
  );
};
