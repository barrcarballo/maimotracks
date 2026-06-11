"use client";

import { TaskStatus } from "@/store/useGameStore";

const CONFIG: Record<TaskStatus, { label: string; className: string; icon?: string }> = {
  sin_empezar: {
    label: "Sin empezar",
    className: "bg-[#E0E0E0] text-[#616161]",
  },
  en_curso: {
    label: "En curso",
    className: "bg-[#fde598] text-[#1a1a1a]",
  },
  terminado: {
    label: "Terminado",
    className: "bg-[#4CAF50] text-white",
    icon: "✓",
  },
};

interface Props {
  status: TaskStatus;
  onClick: () => void;
}

export default function TaskStatusButton({ status, onClick }: Props) {
  const { label, className, icon } = CONFIG[status];
  return (
    <button
      onClick={onClick}
      className={`${className} rounded-[20px] px-[8px] py-[2px] flex items-center gap-[4px] text-[12px] font-normal shrink-0 transition-colors duration-200 cursor-pointer`}
    >
      {icon && <span>{icon}</span>}
      {label}
    </button>
  );
}
