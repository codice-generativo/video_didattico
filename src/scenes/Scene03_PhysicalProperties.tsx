import React from "react";
import { useCurrentFrame, interpolate } from "remotion";
import { SceneWrapper } from "../components/SceneWrapper";
import { SectionTitle } from "../components/SectionTitle";
import { BulletPoint } from "../components/BulletPoint";

export const Scene03_PhysicalProperties: React.FC = () => {
  const frame = useCurrentFrame();
  const DURATION = 360;

  // Flame test glow animation
  const flameGlow = interpolate(
    Math.sin(frame * 0.08),
    [-1, 1],
    [0.3, 0.8]
  );

  const flameOpacity = interpolate(frame, [180, 200], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <SceneWrapper
      background="radial-gradient(ellipse at center, #1a1a2e 0%, #16213e 50%, #0f0f23 100%)"
      durationInFrames={DURATION}
    >
      <div style={{ display: "flex", width: "100%", gap: 60, alignItems: "flex-start" }}>
        {/* Left side - properties */}
        <div style={{ flex: 1 }}>
          <SectionTitle
            title="Propriet\u00E0 Fisiche"
            accentColor="#81D4FA"
          />
          <div style={{ marginTop: 30 }}>
            <BulletPoint
              text="Metallo bianco-argenteo"
              delay={20}
              icon="\u25C8"
              accentColor="#81D4FA"
              fontSize={36}
            />
            <BulletPoint
              text="Relativamente morbido"
              delay={45}
              icon="\u25C8"
              accentColor="#81D4FA"
              fontSize={36}
            />
            <BulletPoint
              text="Si ossida rapidamente all'aria"
              delay={70}
              icon="\u25C8"
              accentColor="#81D4FA"
              fontSize={36}
            />
            <BulletPoint
              text="Reagisce con l'acqua liberando H\u2082"
              delay={95}
              icon="\u25C8"
              accentColor="#81D4FA"
              fontSize={36}
            />
            <BulletPoint
              text="In natura quasi sempre in composti"
              delay={120}
              icon="\u25C8"
              accentColor="#81D4FA"
              fontSize={36}
            />
          </div>
        </div>

        {/* Right side - flame test illustration */}
        <div
          style={{
            flex: 0.6,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            opacity: flameOpacity,
          }}
        >
          <div style={{ position: "relative", width: 260, height: 340 }}>
            {/* Flame */}
            <div
              style={{
                position: "absolute",
                bottom: 80,
                left: "50%",
                transform: "translateX(-50%)",
                width: 100,
                height: 180,
                borderRadius: "50% 50% 50% 50% / 60% 60% 40% 40%",
                background: `radial-gradient(ellipse at bottom, #FF8F00 0%, #FFB74D 40%, #FFCC02 70%, rgba(255,200,0,0.1) 100%)`,
                boxShadow: `0 0 ${60 * flameGlow}px ${30 * flameGlow}px rgba(255,143,0,${flameGlow})`,
                filter: "blur(2px)",
              }}
            />
            {/* Base/Burner */}
            <div
              style={{
                position: "absolute",
                bottom: 40,
                left: "50%",
                transform: "translateX(-50%)",
                width: 60,
                height: 50,
                backgroundColor: "#455A64",
                borderRadius: "4px 4px 8px 8px",
              }}
            />
            <div
              style={{
                position: "absolute",
                bottom: 20,
                left: "50%",
                transform: "translateX(-50%)",
                width: 120,
                height: 24,
                backgroundColor: "#37474F",
                borderRadius: 6,
              }}
            />
          </div>
          <div
            style={{
              fontSize: 28,
              color: "#FFB74D",
              fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
              fontWeight: 700,
              textAlign: "center",
              marginTop: 0,
            }}
          >
            Saggio alla fiamma
          </div>
          <div
            style={{
              fontSize: 22,
              color: "#90A4AE",
              fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
              textAlign: "center",
              marginTop: 6,
            }}
          >
            Colore giallo-arancione
          </div>
        </div>
      </div>
    </SceneWrapper>
  );
};
