"use client";

export default function StarBackground() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none -z-50">
      {/* Sky gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, #0F172A 0%, #1a1a3e 40%, #1E293B 100%)",
        }}
      />

      {/* Stars */}
      <div className="absolute inset-0">
        {Array.from({ length: 50 }).map((_, i) => (
          <div
            key={i}
            className="absolute"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: `${2 + Math.random() * 2}px`,
              height: `${2 + Math.random() * 2}px`,
              background:
                i % 5 === 0 ? "#FFD54F" : i % 3 === 0 ? "#B388FF" : "#E8EAF6",
              opacity: 0.2 + Math.random() * 0.5,
              animation: `twinkle ${2 + Math.random() * 4}s ease-in-out ${Math.random() * 3}s infinite`,
              imageRendering: "pixelated" as const,
            }}
          />
        ))}
      </div>

      {/* Clouds */}
      {[1, 2, 3, 4].map((i) => (
        <div
          key={i}
          className="absolute"
          style={{
            top: `${5 + Math.random() * 80}%`,
            width: `${60 + i * 30}px`,
            height: "16px",
            opacity: 0.04 + i * 0.015,
            animation: `cloudDrift ${60 + i * 20}s linear ${i * 5}s infinite`,
          }}
        >
          {/* Pixel cloud shape */}
          <div
            className="w-full h-full"
            style={{
              background: "rgba(200, 220, 255, 0.5)",
              boxShadow:
                "8px -8px 0 rgba(200, 220, 255, 0.5), 16px 0 0 rgba(200, 220, 255, 0.5), -8px 0 0 rgba(200, 220, 255, 0.5)",
              imageRendering: "pixelated" as const,
            }}
          />
        </div>
      ))}
    </div>
  );
}
