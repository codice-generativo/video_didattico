import React from "react";
import { useCurrentFrame, interpolate } from "remotion";
import { SceneWrapper } from "../components/SceneWrapper";
import { SectionTitle } from "../components/SectionTitle";
import { AnimatedText } from "../components/AnimatedText";

export const Scene02_Etymology: React.FC = () => {
  const frame = useCurrentFrame();
  const DURATION = 240;

  const quoteOpacity = interpolate(frame, [40, 60], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const arrowOpacity = interpolate(frame, [80, 100], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const meaningOpacity = interpolate(frame, [100, 120], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const usageOpacity = interpolate(frame, [140, 160], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <SceneWrapper
      background="radial-gradient(ellipse at center, #1b2838 0%, #0d1b2a 60%, #000814 100%)"
      durationInFrames={DURATION}
    >
      <SectionTitle
        title="Etimologia"
        subtitle="L'origine del nome"
        accentColor="#FFB74D"
      />

      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 20, marginTop: 20 }}>
        {/* Latin word */}
        <div style={{ opacity: quoteOpacity, display: "flex", alignItems: "center", gap: 30 }}>
          <div
            style={{
              fontSize: 72,
              fontWeight: 900,
              color: "#FFB74D",
              fontFamily: "Georgia, serif",
              fontStyle: "italic",
            }}
          >
            calx, calcis
          </div>
        </div>

        {/* Arrow */}
        <div style={{ opacity: arrowOpacity, fontSize: 48, color: "#546E7A" }}>
          \u25BC
        </div>

        {/* Meaning */}
        <div style={{ opacity: meaningOpacity, textAlign: "center" }}>
          <div
            style={{
              fontSize: 44,
              color: "#FFFFFF",
              fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
              fontWeight: 600,
            }}
          >
            &ldquo;Pietra calcarea&rdquo;
          </div>
          <div
            style={{
              fontSize: 30,
              color: "#90A4AE",
              fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
              marginTop: 8,
            }}
          >
            la calce usata nelle malte per costruzioni
          </div>
        </div>

        {/* Historical usage */}
        <div
          style={{
            opacity: usageOpacity,
            marginTop: 20,
            padding: "20px 40px",
            border: "2px solid rgba(255,183,77,0.3)",
            borderRadius: 12,
            backgroundColor: "rgba(255,183,77,0.05)",
          }}
        >
          <AnimatedText
            text="Utilizzata fin dall'antichit\u00E0 nelle costruzioni"
            delay={150}
            fontSize={32}
            color="#CFD8DC"
          />
        </div>
      </div>
    </SceneWrapper>
  );
};
