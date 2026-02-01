import React from "react";
import { useCurrentFrame, interpolate, spring, useVideoConfig } from "remotion";
import { SceneWrapper } from "../components/SceneWrapper";
import { SectionTitle } from "../components/SectionTitle";
import { BulletPoint } from "../components/BulletPoint";

export const Scene06_BiologicalRole: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const DURATION = 540;

  const ionOpacity = interpolate(frame, [200, 220], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Pulsing Ca2+ ion animation
  const pulseScale = interpolate(
    Math.sin(frame * 0.08),
    [-1, 1],
    [0.95, 1.05]
  );

  const plantOpacity = interpolate(frame, [340, 360], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <SceneWrapper
      background="radial-gradient(ellipse at center, #1b2d1b 0%, #0d1f0d 50%, #061006 100%)"
      durationInFrames={DURATION}
    >
      <SectionTitle
        title="Ruolo Biologico"
        subtitle="Il calcio negli esseri viventi"
        accentColor="#EF5350"
      />

      <div style={{ display: "flex", width: "100%", gap: 50, marginTop: 10 }}>
        {/* Left column - solid forms */}
        <div style={{ flex: 1 }}>
          <div
            style={{
              fontSize: 30,
              color: "#EF9A9A",
              fontWeight: 700,
              marginBottom: 16,
              fontFamily: "'Segoe UI', sans-serif",
              opacity: interpolate(frame, [20, 40], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
            }}
          >
            Sali solidi
          </div>
          <BulletPoint text="Gusci e coralli" delay={40} accentColor="#EF5350" icon="\u2022" fontSize={30} />
          <BulletPoint text="Ossa e denti (idrossiapatite)" delay={65} accentColor="#EF5350" icon="\u2022" fontSize={30} />
          <BulletPoint text="Fosfato di calcio nel collagene" delay={90} accentColor="#EF5350" icon="\u2022" fontSize={30} />
        </div>

        {/* Right column - dissolved */}
        <div style={{ flex: 1 }}>
          <div
            style={{
              fontSize: 30,
              color: "#EF9A9A",
              fontWeight: 700,
              marginBottom: 16,
              fontFamily: "'Segoe UI', sans-serif",
              opacity: ionOpacity,
            }}
          >
            Ione Ca\u00B2\u207A &mdash; Messaggero chimico
          </div>

          {/* Animated ion */}
          <div
            style={{
              opacity: ionOpacity,
              display: "flex",
              alignItems: "center",
              gap: 20,
              marginBottom: 16,
            }}
          >
            <div
              style={{
                transform: `scale(${pulseScale})`,
                width: 70,
                height: 70,
                borderRadius: "50%",
                background: "radial-gradient(circle, #EF5350 0%, rgba(239,83,80,0.2) 100%)",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                fontSize: 26,
                fontWeight: 800,
                color: "#FFFFFF",
                fontFamily: "monospace",
                boxShadow: "0 0 20px rgba(239,83,80,0.4)",
              }}
            >
              Ca\u00B2\u207A
            </div>
          </div>

          <BulletPoint text="Contrazione muscolare" delay={230} accentColor="#EF5350" icon="\u2192" fontSize={28} />
          <BulletPoint text="Segnale nelle cellule nervose" delay={260} accentColor="#EF5350" icon="\u2192" fontSize={28} />
          <BulletPoint text="Coagulazione del sangue" delay={290} accentColor="#EF5350" icon="\u2192" fontSize={28} />
        </div>
      </div>

      {/* Plant section */}
      <div
        style={{
          opacity: plantOpacity,
          marginTop: 20,
          padding: "16px 32px",
          border: "1px solid rgba(102,187,106,0.3)",
          borderRadius: 10,
          backgroundColor: "rgba(102,187,106,0.08)",
          width: "90%",
        }}
      >
        <div style={{ fontSize: 28, color: "#A5D6A7", fontFamily: "'Segoe UI', sans-serif", textAlign: "center" }}>
          <span style={{ fontWeight: 700, color: "#66BB6A" }}>Nelle piante:</span> crescita, stabilit\u00E0 delle pareti cellulari, risposta agli stress
        </div>
      </div>
    </SceneWrapper>
  );
};
