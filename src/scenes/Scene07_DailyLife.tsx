import React from "react";
import { useCurrentFrame, interpolate, spring, useVideoConfig } from "remotion";
import { SceneWrapper } from "../components/SceneWrapper";
import { SectionTitle } from "../components/SectionTitle";
import { BulletPoint } from "../components/BulletPoint";

const MaterialCard: React.FC<{
  name: string;
  delay: number;
  color: string;
}> = ({ name, delay, color }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scale = spring({
    frame: frame - delay,
    fps,
    config: { damping: 12, stiffness: 100 },
  });

  return (
    <div
      style={{
        transform: `scale(${scale})`,
        padding: "14px 28px",
        borderRadius: 12,
        border: `2px solid ${color}`,
        backgroundColor: `${color}15`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <span
        style={{
          fontSize: 26,
          color,
          fontWeight: 700,
          fontFamily: "'Segoe UI', sans-serif",
        }}
      >
        {name}
      </span>
    </div>
  );
};

export const Scene07_DailyLife: React.FC = () => {
  const frame = useCurrentFrame();
  const DURATION = 360;

  const pyramidOpacity = interpolate(frame, [200, 220], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <SceneWrapper
      background="radial-gradient(ellipse at center, #2c1f0e 0%, #1a150a 50%, #0d0a05 100%)"
      durationInFrames={DURATION}
    >
      <SectionTitle
        title="Vita Quotidiana"
        subtitle="Il calcio nelle costruzioni"
        accentColor="#FFB74D"
      />

      {/* Material cards grid */}
      <div
        style={{
          display: "flex",
          gap: 20,
          flexWrap: "wrap",
          justifyContent: "center",
          marginTop: 20,
          marginBottom: 30,
        }}
      >
        <MaterialCard name="Calcare" delay={25} color="#FFB74D" />
        <MaterialCard name="Cemento" delay={40} color="#FFA726" />
        <MaterialCard name="Calce" delay={55} color="#FF9800" />
        <MaterialCard name="Gesso" delay={70} color="#FB8C00" />
        <MaterialCard name="Cartongesso" delay={85} color="#F57C00" />
      </div>

      {/* Pyramid fact */}
      <div
        style={{
          opacity: pyramidOpacity,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 16,
          marginTop: 10,
        }}
      >
        {/* Simplified pyramid shape */}
        <div style={{ position: "relative", width: 180, height: 140 }}>
          <div
            style={{
              width: 0,
              height: 0,
              borderLeft: "90px solid transparent",
              borderRight: "90px solid transparent",
              borderBottom: "140px solid rgba(255,183,77,0.25)",
            }}
          />
          <div
            style={{
              position: "absolute",
              bottom: 0,
              left: "50%",
              transform: "translateX(-50%)",
              width: 180,
              height: 2,
              backgroundColor: "#FFB74D",
            }}
          />
        </div>

        <div
          style={{
            fontSize: 30,
            color: "#FFFFFF",
            fontFamily: "'Segoe UI', sans-serif",
            textAlign: "center",
            maxWidth: 800,
          }}
        >
          Il rivestimento esterno della{" "}
          <span style={{ color: "#FFB74D", fontWeight: 700 }}>
            Grande Piramide di Giza
          </span>
        </div>
        <div
          style={{
            fontSize: 24,
            color: "#90A4AE",
            fontFamily: "'Segoe UI', sans-serif",
            textAlign: "center",
          }}
        >
          era fatto di calcare
        </div>
      </div>
    </SceneWrapper>
  );
};
