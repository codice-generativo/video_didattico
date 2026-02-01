import React from "react";
import { interpolate, useCurrentFrame } from "remotion";

export const BulletPoint: React.FC<{
  text: string;
  delay?: number;
  icon?: string;
  color?: string;
  accentColor?: string;
  fontSize?: number;
}> = ({
  text,
  delay = 0,
  icon = "\u25CF",
  color = "#FFFFFF",
  accentColor = "#4FC3F7",
  fontSize = 34,
}) => {
  const frame = useCurrentFrame();

  const opacity = interpolate(frame - delay, [0, 15], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const translateX = interpolate(frame - delay, [0, 15], [-40, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        opacity,
        transform: `translateX(${translateX}px)`,
        display: "flex",
        alignItems: "flex-start",
        gap: 16,
        marginBottom: 18,
      }}
    >
      <span style={{ color: accentColor, fontSize: fontSize * 0.6, marginTop: 6 }}>
        {icon}
      </span>
      <span
        style={{
          fontSize,
          color,
          fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
          lineHeight: 1.4,
        }}
      >
        {text}
      </span>
    </div>
  );
};
