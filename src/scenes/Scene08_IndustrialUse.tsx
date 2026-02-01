import React from "react";
import { useCurrentFrame, interpolate } from "remotion";
import { SceneWrapper } from "../components/SceneWrapper";
import { SectionTitle } from "../components/SectionTitle";
import { BulletPoint } from "../components/BulletPoint";

export const Scene08_IndustrialUse: React.FC = () => {
  const frame = useCurrentFrame();
  const DURATION = 300;

  const gearRotation = frame * 0.8;

  return (
    <SceneWrapper
      background="radial-gradient(ellipse at center, #1c1c2e 0%, #141428 50%, #0a0a1a 100%)"
      durationInFrames={DURATION}
    >
      <div style={{ display: "flex", width: "100%", gap: 50, alignItems: "flex-start" }}>
        <div style={{ flex: 1.2 }}>
          <SectionTitle
            title="Uso Industriale"
            subtitle="Metallurgia e processi chimici"
            accentColor="#42A5F5"
          />

          <div style={{ marginTop: 20 }}>
            <BulletPoint
              text="Agente riducente e disossidante"
              delay={25}
              icon="\u2699"
              accentColor="#42A5F5"
              fontSize={32}
            />
            <BulletPoint
              text="Purifica acciaio e alluminio"
              delay={55}
              icon="\u2699"
              accentColor="#42A5F5"
              fontSize={32}
            />
            <BulletPoint
              text="Lavora zirconio, ittrio, terre rare"
              delay={85}
              icon="\u2699"
              accentColor="#42A5F5"
              fontSize={32}
            />
            <BulletPoint
              text="Entra nella composizione di leghe"
              delay={115}
              icon="\u2699"
              accentColor="#42A5F5"
              fontSize={32}
            />
          </div>

          <div style={{ marginTop: 30, opacity: interpolate(frame, [160, 180], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}>
            <div
              style={{
                fontSize: 30,
                fontWeight: 700,
                color: "#64B5F6",
                fontFamily: "'Segoe UI', sans-serif",
                marginBottom: 12,
              }}
            >
              Cloruro di calcio (CaCl\u2082)
            </div>
            <BulletPoint text="Essiccante per togliere umidit\u00E0" delay={190} accentColor="#64B5F6" icon="\u2022" fontSize={28} />
            <BulletPoint text="Fertilizzanti e mangimi" delay={210} accentColor="#64B5F6" icon="\u2022" fontSize={28} />
            <BulletPoint text="Processi industriali vari" delay={230} accentColor="#64B5F6" icon="\u2022" fontSize={28} />
          </div>
        </div>

        {/* Decorative gear */}
        <div
          style={{
            flex: 0.5,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            height: "100%",
          }}
        >
          <div style={{ position: "relative" }}>
            {/* Large gear */}
            <svg width="200" height="200" viewBox="0 0 200 200" style={{ transform: `rotate(${gearRotation}deg)` }}>
              <path
                d="M100 20 L108 40 L120 28 L122 50 L138 42 L134 64 L152 60 L142 80 L160 82 L146 98 L162 106 L144 116 L156 130 L136 132 L142 150 L122 144 L122 162 L106 150 L100 168 L94 150 L78 162 L78 144 L58 150 L64 132 L44 130 L56 116 L38 106 L54 98 L40 82 L58 80 L48 60 L66 64 L62 42 L78 50 L80 28 L92 40 Z"
                fill="none"
                stroke="#42A5F5"
                strokeWidth="2"
                opacity="0.6"
              />
              <circle cx="100" cy="100" r="30" fill="none" stroke="#42A5F5" strokeWidth="2" opacity="0.6" />
            </svg>
            {/* Small gear */}
            <svg
              width="100"
              height="100"
              viewBox="0 0 100 100"
              style={{
                position: "absolute",
                top: 130,
                left: 130,
                transform: `rotate(${-gearRotation * 1.5}deg)`,
              }}
            >
              <path
                d="M50 10 L54 22 L62 16 L62 30 L72 26 L68 38 L80 38 L72 48 L82 52 L72 58 L80 66 L68 66 L72 78 L62 74 L62 86 L54 80 L50 90 L46 80 L38 86 L38 74 L28 78 L32 66 L20 66 L28 58 L18 52 L28 48 L20 38 L32 38 L28 26 L38 30 L38 16 L46 22 Z"
                fill="none"
                stroke="#64B5F6"
                strokeWidth="2"
                opacity="0.5"
              />
              <circle cx="50" cy="50" r="15" fill="none" stroke="#64B5F6" strokeWidth="2" opacity="0.5" />
            </svg>
          </div>
        </div>
      </div>
    </SceneWrapper>
  );
};
