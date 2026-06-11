"use client";

import { useEffect, useRef, useState } from "react";
import { useGameStore } from "@/store/useGameStore";

interface Props {
  heightClass?: string;
  trackColorClass?: string;
  fillColor?: string;
  className?: string;
}

export default function XpBar({
  heightClass = "h-[6px]",
  trackColorClass = "bg-[#d7b9c7]",
  fillColor = "#fde598",
  className = "",
}: Props) {
  const user       = useGameStore((s) => s.user);
  const xpPercent  = Math.round((user.currentXP / user.maxXP) * 100);
  const [shining, setShining] = useState(false);
  const prevXp     = useRef(user.currentXP);

  useEffect(() => {
    if (user.currentXP > prevXp.current) {
      setShining(false);
      // next tick so re-mount triggers animation fresh
      requestAnimationFrame(() => setShining(true));
      const t = setTimeout(() => setShining(false), 1000);
      prevXp.current = user.currentXP;
      return () => clearTimeout(t);
    }
    prevXp.current = user.currentXP;
  }, [user.currentXP]);

  return (
    <div className={`relative ${heightClass} rounded-[20px] ${trackColorClass} ${className}`}>
      <div
        className="absolute left-0 top-0 h-full rounded-[20px] overflow-hidden"
        style={{
          width: `${xpPercent}%`,
          background: fillColor,
          transition: "width 0.9s cubic-bezier(0.4, 0, 0.2, 1)",
        }}
      >
        {shining && <div className="xp-bar-shine absolute inset-0" />}
      </div>
    </div>
  );
}
