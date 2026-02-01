import React from "react";
import { interpolate, useCurrentFrame } from "remotion";

export const SectionTitle: React.FC<{
  title: string;
  subtitle?: string;
  color?: string;
  accentColor?: string;
}> = ({
  title,
  subtitle,
  color = "#FFFFFF",
  accentColor = "#4FC3F7",
}) => {
  const frame = useCurrentFrame();

  const lineWidth = interpolate(frame, [5, 30], [0, 200], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const titleOpacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const subtitleOpacity = interpolate(frame, [15, 35], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        marginBottom: 40,
      }}
    >
      <div
        style={{
          fontSize: 56,
          fontWeight: 800,
          color,
          opacity: titleOpacity,
          fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
          textTransform: "uppercase",
          letterSpacing: 4,
        }}
      >
        {title}
      </div>
      <div
        style={{
          width: lineWidth,
          height: 4,
          backgroundColor: accentColor,
          marginTop: 12,
          borderRadius: 2,
        }}
      />
      {subtitle && (
        <div
          style={{
            fontSize: 28,
            color: accentColor,
            opacity: subtitleOpacity,
            marginTop: 16,
            fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
            fontStyle: "italic",
          }}
        >
          {subtitle}
        </div>
      )}
    </div>
  );
};
