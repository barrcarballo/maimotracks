"use client";

import type { Badge } from "@/store/useGameStore";

const CONFETTI: Array<{
  left: string; delay: string; dur: string; size: number; color: string; round: boolean;
}> = [
  { left: "5%",  delay: "0s",    dur: "0.9s",  size: 8,  color: "#FDE598", round: false },
  { left: "12%", delay: "0.15s", dur: "1.0s",  size: 10, color: "#FF5534", round: true  },
  { left: "20%", delay: "0.05s", dur: "0.8s",  size: 7,  color: "#5E4696", round: false },
  { left: "28%", delay: "0.2s",  dur: "1.1s",  size: 9,  color: "#4CAF50", round: true  },
  { left: "36%", delay: "0.1s",  dur: "0.9s",  size: 6,  color: "#FDE598", round: false },
  { left: "43%", delay: "0.3s",  dur: "1.0s",  size: 11, color: "#FF5534", round: true  },
  { left: "50%", delay: "0.08s", dur: "0.85s", size: 8,  color: "#ffffff", round: false },
  { left: "58%", delay: "0.25s", dur: "0.95s", size: 7,  color: "#FDE598", round: true  },
  { left: "65%", delay: "0.12s", dur: "1.05s", size: 10, color: "#5E4696", round: false },
  { left: "72%", delay: "0.35s", dur: "0.9s",  size: 9,  color: "#4CAF50", round: true  },
  { left: "80%", delay: "0.07s", dur: "0.8s",  size: 6,  color: "#FF5534", round: false },
  { left: "88%", delay: "0.18s", dur: "1.0s",  size: 11, color: "#FDE598", round: true  },
  { left: "15%", delay: "0.4s",  dur: "1.15s", size: 7,  color: "#ffffff", round: false },
  { left: "45%", delay: "0.28s", dur: "0.88s", size: 9,  color: "#FF5534", round: true  },
  { left: "70%", delay: "0.42s", dur: "1.02s", size: 8,  color: "#5E4696", round: false },
  { left: "25%", delay: "0.22s", dur: "0.92s", size: 10, color: "#4CAF50", round: true  },
  { left: "55%", delay: "0.33s", dur: "1.08s", size: 7,  color: "#FDE598", round: false },
  { left: "82%", delay: "0.16s", dur: "0.83s", size: 9,  color: "#ffffff", round: true  },
];

interface Props {
  badge: Badge | null;
  onClose: () => void;
}

export default function BadgeModal({ badge, onClose }: Props) {
  if (!badge) return null;

  return (
    <div
      className="fixed inset-0 z-[60] modal-overlay overflow-hidden"
      style={{ background: "rgba(0,0,0,0.6)" }}
      onClick={onClose}
    >
      {/* CSS confetti */}
      {CONFETTI.map((c, i) => (
        <div
          key={i}
          className="absolute top-0 pointer-events-none"
          style={{
            left: c.left,
            width: c.size,
            height: c.round ? c.size : c.size * 1.6,
            background: c.color,
            borderRadius: c.round ? "50%" : "2px",
            animationName: "confetti-fall",
            animationDuration: c.dur,
            animationDelay: c.delay,
            animationFillMode: "forwards",
            animationTimingFunction: "ease-in",
          }}
        />
      ))}

      {/* Centered card */}
      <div
        className="absolute inset-0 flex items-center justify-center px-[28px]"
        onClick={onClose}
      >
        <div
          className="badge-card w-full glass-card px-[32px] py-[40px] flex flex-col items-center text-center"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Badge icon with golden glow */}
          <div
            className="badge-glow w-[120px] h-[120px] rounded-full flex items-center justify-center mb-[24px]"
            style={{ background: "rgba(253,229,152,0.18)" }}
          >
            {badge.iconSrc ? (
              <img src={badge.iconSrc} alt={badge.label} className="w-[88px] h-[88px] object-contain" />
            ) : (
              <span className="text-[52px]">🏅</span>
            )}
          </div>

          <p className="text-[20px] font-semibold text-[#1a1a1a]">
            ¡Nueva insignia desbloqueada!
          </p>
          <p className="text-[24px] font-bold text-[#5e4696] mt-[8px]">{badge.label}</p>
          <p className="text-[14px] text-[#727272] mt-[8px]">
            Seguí así, vas muy bien 🌟
          </p>

          <button
            onClick={onClose}
            className="mt-[28px] w-full py-[14px] rounded-[20px] text-[16px] font-semibold text-[#1a1a1a] cursor-pointer"
            style={{ background: "#fde598" }}
          >
            ¡Genial!
          </button>
        </div>
      </div>
    </div>
  );
}
