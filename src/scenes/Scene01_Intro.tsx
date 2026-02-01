import React from "react";
import {
  useCurrentFrame,
  interpolate,
  spring,
  useVideoConfig,
} from "remotion";
import { PeriodicElement } from "../components/PeriodicElement";

export const Scene01_Intro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleScale = spring({
    frame: frame - 20,
    fps,
    config: { damping: 12, stiffness: 80 },
  });

  const subtitleOpacity = interpolate(frame, [50, 70], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const subtitleY = interpolate(frame, [50, 70], [20, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const taglineOpacity = interpolate(frame, [90, 110], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Animated particles
  const particles = Array.from({ length: 20 }, (_, i) => {
    const x = Math.sin(i * 1.5 + frame * 0.02) * 400 + 960;
    const y = Math.cos(i * 2.1 + frame * 0.015) * 300 + 540;
    const size = 3 + Math.sin(i + frame * 0.03) * 2;
    const opacity = 0.2 + Math.sin(i * 0.8 + frame * 0.04) * 0.15;
    return { x, y, size, opacity };
  });

  const fadeOut = interpolate(frame, [270, 300], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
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
        opacity: fadeOut,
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

      {/* Periodic element card */}
      <PeriodicElement delay={5} size={300} />

      {/* Main title */}
      <div
        style={{
          transform: `scale(${titleScale})`,
          fontSize: 90,
          fontWeight: 900,
          color: "#FFFFFF",
          fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
          marginTop: 40,
          letterSpacing: 8,
          textShadow: "0 0 40px rgba(79,195,247,0.5)",
        }}
      >
        IL CALCIO
      </div>

      {/* Subtitle */}
      <div
        style={{
          opacity: subtitleOpacity,
          transform: `translateY(${subtitleY}px)`,
          fontSize: 36,
          color: "#4FC3F7",
          fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
          fontWeight: 300,
          marginTop: 16,
          letterSpacing: 6,
        }}
      >
        Metallo Alcalino-Terroso
      </div>

      {/* Tagline */}
      <div
        style={{
          opacity: taglineOpacity,
          fontSize: 26,
          color: "#B0BEC5",
          fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
          marginTop: 24,
          fontStyle: "italic",
        }}
      >
        Numero atomico 20 &bull; Gruppo 2 &bull; Periodo 4 &bull; Blocco s
      </div>
    </div>
  );
};
