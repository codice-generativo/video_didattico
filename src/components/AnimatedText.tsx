import React from "react";
import { interpolate, useCurrentFrame } from "remotion";

export const AnimatedText: React.FC<{
  text: string;
  delay?: number;
  style?: React.CSSProperties;
  fontSize?: number;
  color?: string;
  fontWeight?: string | number;
  textAlign?: "left" | "center" | "right";
}> = ({
  text,
  delay = 0,
  style = {},
  fontSize = 42,
  color = "#FFFFFF",
  fontWeight = "normal",
  textAlign = "center",
}) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame - delay, [0, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const translateY = interpolate(frame - delay, [0, 20], [30, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        opacity,
        transform: `translateY(${translateY}px)`,
        fontSize,
        color,
        fontWeight,
        textAlign,
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
        lineHeight: 1.5,
        ...style,
      }}
    >
      {text}
    </div>
  );
};
