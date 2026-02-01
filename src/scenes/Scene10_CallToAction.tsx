import React from "react";
import {
  useCurrentFrame,
  interpolate,
  spring,
  useVideoConfig,
} from "remotion";

export const Scene10_CallToAction: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const DURATION = 360;

  // Animated element card reappearance
  const cardScale = spring({
    frame: frame - 10,
    fps,
    config: { damping: 14, stiffness: 80 },
  });

  // CTA button animation
  const ctaScale = spring({
    frame: frame - 60,
    fps,
    config: { damping: 10, stiffness: 60 },
  });

  // Pulsing effect for CTA
  const pulseScale = interpolate(
    Math.sin((frame - 90) * 0.06),
    [-1, 1],
    [1, 1.05]
  );

  const ctaGlow = interpolate(
    Math.sin((frame - 90) * 0.06),
    [-1, 1],
    [10, 30]
  );

  const thanksOpacity = interpolate(frame, [120, 150], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Particles
  const particles = Array.from({ length: 30 }, (_, i) => {
    const angle = (i / 30) * Math.PI * 2 + frame * 0.01;
    const radius = 300 + Math.sin(i * 2 + frame * 0.02) * 100;
    const x = Math.cos(angle) * radius + 960;
    const y = Math.sin(angle) * radius + 540;
    const size = 2 + Math.sin(i + frame * 0.03) * 1.5;
    const opacity = 0.15 + Math.sin(i * 0.5 + frame * 0.04) * 0.1;
    return { x, y, size, opacity };
  });

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        background:
          "radial-gradient(ellipse at center, #1a237e 0%, #0d1b2a 50%, #000814 100%)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Particles */}
      {particles.map((p, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: p.x,
            top: p.y,
            width: p.size,
            height: p.size,
            borderRadius: "50%",
            backgroundColor: "#4FC3F7",
            opacity: p.opacity,
          }}
        />
      ))}

      {/* Small periodic element */}
      <div
        style={{
          transform: `scale(${cardScale})`,
          width: 120,
          height: 120,
          border: "3px solid #4FC3F7",
          borderRadius: 12,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          background:
            "linear-gradient(135deg, rgba(79,195,247,0.15), rgba(79,195,247,0.05))",
          boxShadow: "0 0 20px rgba(79,195,247,0.3)",
        }}
      >
        <div
          style={{
            fontSize: 14,
            color: "#4FC3F7",
            fontFamily: "monospace",
            fontWeight: 700,
            position: "absolute",
          }}
        />
        <div
          style={{
            fontSize: 48,
            fontWeight: 900,
            color: "#FFFFFF",
            fontFamily: "'Segoe UI', sans-serif",
          }}
        >
          Ca
        </div>
        <div
          style={{
            fontSize: 14,
            color: "#78909C",
            fontFamily: "monospace",
            marginTop: -4,
          }}
        >
          20
        </div>
      </div>

      {/* Thank you */}
      <div
        style={{
          opacity: thanksOpacity,
          fontSize: 36,
          color: "#B0BEC5",
          fontFamily: "'Segoe UI', sans-serif",
          marginTop: 30,
          fontWeight: 300,
          letterSpacing: 4,
        }}
      >
        Grazie per aver guardato!
      </div>

      {/* CTA Button */}
      <div
        style={{
          transform: `scale(${ctaScale * pulseScale})`,
          marginTop: 40,
          padding: "24px 64px",
          borderRadius: 16,
          background: "linear-gradient(135deg, #E53935 0%, #C62828 100%)",
          boxShadow: `0 0 ${ctaGlow}px rgba(229,57,53,0.6), 0 8px 32px rgba(0,0,0,0.3)`,
          cursor: "pointer",
        }}
      >
        <div
          style={{
            fontSize: 52,
            fontWeight: 900,
            color: "#FFFFFF",
            fontFamily: "'Segoe UI', sans-serif",
            letterSpacing: 4,
            textTransform: "uppercase",
          }}
        >
          ISCRIVITI AL CANALE
        </div>
      </div>

      {/* Bell icon hint */}
      <div
        style={{
          opacity: interpolate(frame, [180, 210], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          marginTop: 20,
          fontSize: 28,
          color: "#78909C",
          fontFamily: "'Segoe UI', sans-serif",
          display: "flex",
          alignItems: "center",
          gap: 10,
        }}
      >
        <span style={{ fontSize: 32 }}>{"\uD83D\uDD14"}</span>
        Attiva le notifiche per non perderti i prossimi video
      </div>
    </div>
  );
};
