"use client";

import { useState } from "react";
import { useGameStore } from "@/store/useGameStore";
import TaskStatusButton from "@/components/TaskStatusButton";

interface Props {
  taskId: string;
  title: string;
  subtitle: string;
  progress: number;
  iconSrc: string;
  iconColor: string;
  xpReward?: number;
  className?: string;
}

export default function TaskCard({
  taskId,
  title,
  subtitle,
  progress,
  iconSrc,
  iconColor,
  xpReward = 20,
  className = "",
}: Props) {
  const task = useGameStore((s) => s.tasks.find((t) => t.id === taskId));
  const cycleTaskStatus = useGameStore((s) => s.cycleTaskStatus);
  const [showXp, setShowXp] = useState(false);

  const status = task?.status ?? "en_curso";

  function handleClick() {
    const statuses = ["sin_empezar", "en_curso", "terminado"] as const;
    const idx = task ? statuses.indexOf(task.status) : 1;
    const next = statuses[(idx + 1) % statuses.length];

    cycleTaskStatus(taskId);

    if (next === "terminado") {
      setShowXp(true);
      setTimeout(() => setShowXp(false), 2000);
    }
  }

  return (
    <div className={`glass-card px-[20px] py-[18px] flex items-center gap-[14px] relative ${className}`}>
      {showXp && (
        <div className="absolute right-[14px] top-[-14px] xp-reward pointer-events-none z-10">
          <span className="bg-[#4CAF50] text-white text-[11px] font-semibold px-[10px] py-[4px] rounded-full shadow-md">
            +{xpReward} XP ✓
          </span>
        </div>
      )}
      <div
        className="glass-icon w-[48px] h-[48px] flex items-center justify-center shrink-0"
        style={{ background: iconColor }}
      >
        {iconSrc && <img src={iconSrc} alt="" className="w-[28px] h-[28px]" />}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-[12px] font-normal text-black">{title}</p>
        <p className="text-[10px] text-[#727272] mt-[2px]">{subtitle}</p>
        <div className="relative mt-[6px] h-[4px] rounded-[20px] bg-white">
          <div
            className="absolute left-0 top-0 h-full rounded-[20px] bg-[#333] transition-[width] duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
      <div className="shrink-0">
        <TaskStatusButton status={status} onClick={handleClick} />
      </div>
    </div>
  );
}
