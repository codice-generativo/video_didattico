import React from "react";
import { useCurrentFrame, interpolate, spring, useVideoConfig } from "remotion";
import { SceneWrapper } from "../components/SceneWrapper";
import { SectionTitle } from "../components/SectionTitle";
import { BulletPoint } from "../components/BulletPoint";

const FoodItem: React.FC<{
  name: string;
  emoji: string;
  delay: number;
}> = ({ name, emoji, delay }) => {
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
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 8,
      }}
    >
      <div
        style={{
          width: 90,
          height: 90,
          borderRadius: "50%",
          background: "linear-gradient(135deg, rgba(76,175,80,0.2), rgba(76,175,80,0.05))",
          border: "2px solid rgba(76,175,80,0.4)",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          fontSize: 40,
        }}
      >
        {emoji}
      </div>
      <span
        style={{
          fontSize: 18,
          color: "#A5D6A7",
          fontFamily: "'Segoe UI', sans-serif",
          textAlign: "center",
        }}
      >
        {name}
      </span>
    </div>
  );
};

export const Scene09_Nutrition: React.FC = () => {
  const frame = useCurrentFrame();
  const DURATION = 480;

  const absorptionOpacity = interpolate(frame, [280, 300], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const ageOpacity = interpolate(frame, [360, 380], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <SceneWrapper
      background="radial-gradient(ellipse at center, #1a2e1a 0%, #0d1f0d 50%, #081008 100%)"
      durationInFrames={DURATION}
    >
      <SectionTitle
        title="Ruolo Nutrizionale"
        subtitle="Fonti alimentari e assorbimento"
        accentColor="#4CAF50"
      />

      {/* Food sources */}
      <div
        style={{
          display: "flex",
          gap: 30,
          justifyContent: "center",
          marginTop: 10,
          marginBottom: 30,
          flexWrap: "wrap",
        }}
      >
        <FoodItem name="Latte" emoji="\uD83E\uDD5B" delay={20} />
        <FoodItem name="Yogurt" emoji="\uD83E\uDD5B" delay={35} />
        <FoodItem name="Formaggi" emoji="\uD83E\uDDC0" delay={50} />
        <FoodItem name="Verdure" emoji="\uD83E\uDD66" delay={65} />
        <FoodItem name="Legumi" emoji="\uD83E\uDED8" delay={80} />
        <FoodItem name="Pesce" emoji="\uD83D\uDC1F" delay={95} />
      </div>

      {/* Supplements */}
      <div style={{ width: "85%", marginTop: 5 }}>
        <BulletPoint
          text="Integratori: carbonato o citrato di calcio"
          delay={120}
          icon="\uD83D\uDC8A"
          accentColor="#4CAF50"
          fontSize={30}
        />
        <BulletPoint
          text="Antiacidi: neutralizzano l'acidit\u00E0 gastrica"
          delay={150}
          icon="\uD83D\uDC8A"
          accentColor="#4CAF50"
          fontSize={30}
        />
      </div>

      {/* Absorption factors */}
      <div
        style={{
          opacity: absorptionOpacity,
          marginTop: 20,
          padding: "16px 32px",
          border: "1px solid rgba(76,175,80,0.3)",
          borderRadius: 10,
          backgroundColor: "rgba(76,175,80,0.08)",
          width: "85%",
        }}
      >
        <div
          style={{
            fontSize: 26,
            color: "#C8E6C9",
            fontFamily: "'Segoe UI', sans-serif",
            textAlign: "center",
            fontWeight: 600,
            marginBottom: 8,
          }}
        >
          L'assorbimento dipende da:
        </div>
        <div
          style={{
            fontSize: 24,
            color: "#A5D6A7",
            fontFamily: "'Segoe UI', sans-serif",
            textAlign: "center",
          }}
        >
          pH dello stomaco &bull; Vitamina D &bull; Tipo di alimento
        </div>
      </div>

      {/* Age variation */}
      <div
        style={{
          opacity: ageOpacity,
          marginTop: 16,
          display: "flex",
          gap: 40,
          justifyContent: "center",
        }}
      >
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: 36, color: "#66BB6A", fontWeight: 800, fontFamily: "'Segoe UI', sans-serif" }}>
            Alto
          </div>
          <div style={{ fontSize: 20, color: "#90A4AE", fontFamily: "'Segoe UI', sans-serif" }}>
            Bambini
          </div>
        </div>
        <div style={{ fontSize: 36, color: "#546E7A", alignSelf: "center" }}>\u25B6</div>
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: 36, color: "#FFA726", fontWeight: 800, fontFamily: "'Segoe UI', sans-serif" }}>
            Medio
          </div>
          <div style={{ fontSize: 20, color: "#90A4AE", fontFamily: "'Segoe UI', sans-serif" }}>
            Adulti
          </div>
        </div>
        <div style={{ fontSize: 36, color: "#546E7A", alignSelf: "center" }}>\u25B6</div>
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: 36, color: "#EF5350", fontWeight: 800, fontFamily: "'Segoe UI', sans-serif" }}>
            Basso
          </div>
          <div style={{ fontSize: 20, color: "#90A4AE", fontFamily: "'Segoe UI', sans-serif" }}>
            Anziani
          </div>
        </div>
      </div>
    </SceneWrapper>
  );
};
