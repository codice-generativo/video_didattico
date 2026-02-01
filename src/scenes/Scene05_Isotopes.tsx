import React from "react";
import { useCurrentFrame, interpolate, spring, useVideoConfig } from "remotion";
import { SceneWrapper } from "../components/SceneWrapper";
import { SectionTitle } from "../components/SectionTitle";

const IsotopeBox: React.FC<{
  label: string;
  mass: string;
  highlighted?: boolean;
  delay: number;
  note?: string;
}> = ({ label, mass, highlighted = false, delay, note }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scale = spring({
    frame: frame - delay,
    fps,
    config: { damping: 12, stiffness: 100 },
  });

  const glowIntensity = highlighted
    ? interpolate(Math.sin(frame * 0.06), [-1, 1], [10, 25])
    : 0;

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
      <div
        style={{
          transform: `scale(${scale})`,
          width: 130,
          height: 130,
          borderRadius: 16,
          border: `3px solid ${highlighted ? "#CE93D8" : "#5C6BC0"}`,
          background: highlighted
            ? "linear-gradient(135deg, rgba(206,147,216,0.2), rgba(206,147,216,0.05))"
            : "linear-gradient(135deg, rgba(92,107,192,0.15), rgba(92,107,192,0.05))",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          boxShadow: highlighted
            ? `0 0 ${glowIntensity}px rgba(206,147,216,0.5)`
            : "none",
        }}
      >
        <div style={{ fontSize: 18, color: "#90A4AE", fontFamily: "monospace" }}>
          {mass}
        </div>
        <div
          style={{
            fontSize: 42,
            fontWeight: 800,
            color: highlighted ? "#CE93D8" : "#7986CB",
            fontFamily: "'Segoe UI', sans-serif",
          }}
        >
          {label}
        </div>
      </div>
      {note && (
        <div
          style={{
            fontSize: 16,
            color: "#CE93D8",
            fontFamily: "'Segoe UI', sans-serif",
            textAlign: "center",
            maxWidth: 140,
          }}
        >
          {note}
        </div>
      )}
    </div>
  );
};

export const Scene05_Isotopes: React.FC = () => {
  const frame = useCurrentFrame();
  const DURATION = 240;

  const noteOpacity = interpolate(frame, [120, 140], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <SceneWrapper
      background="radial-gradient(ellipse at center, #1a1a3e 0%, #12122a 50%, #0a0a1a 100%)"
      durationInFrames={DURATION}
    >
      <SectionTitle
        title="Isotopi Naturali"
        subtitle="6 isotopi stabili"
        accentColor="#CE93D8"
      />

      <div
        style={{
          display: "flex",
          gap: 30,
          marginTop: 40,
          flexWrap: "wrap",
          justifyContent: "center",
        }}
      >
        <IsotopeBox label="Ca" mass="40" highlighted delay={20} note="Pi\u00F9 abbondante" />
        <IsotopeBox label="Ca" mass="42" delay={35} />
        <IsotopeBox label="Ca" mass="43" delay={50} />
        <IsotopeBox label="Ca" mass="44" delay={65} />
        <IsotopeBox label="Ca" mass="46" delay={80} />
        <IsotopeBox label="Ca" mass="48" highlighted delay={95} note="Doppio decad. beta" />
      </div>

      <div
        style={{
          opacity: noteOpacity,
          marginTop: 40,
          padding: "16px 32px",
          border: "1px solid rgba(206,147,216,0.3)",
          borderRadius: 10,
          backgroundColor: "rgba(206,147,216,0.05)",
        }}
      >
        <div
          style={{
            fontSize: 28,
            color: "#B0BEC5",
            fontFamily: "'Segoe UI', sans-serif",
            textAlign: "center",
          }}
        >
          Ca-40 e Ca-48: importanti in <span style={{ color: "#CE93D8" }}>geochimica</span> e
          studi sul <span style={{ color: "#CE93D8" }}>metabolismo</span>
        </div>
      </div>
    </SceneWrapper>
  );
};
