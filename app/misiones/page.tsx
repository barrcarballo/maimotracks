"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import TaskCard from "@/components/TaskCard";
import AddTaskModal from "@/components/AddTaskModal";
import XpBar from "@/components/XpBar";
import { useGameStore } from "@/store/useGameStore";

const imgBg             = "/bg-aura.svg";
const imgFire           = "https://www.figma.com/api/mcp/asset/f44d0608-93e6-4306-9ca5-1449f81fef8b";
const imgBookBookmark   = "https://www.figma.com/api/mcp/asset/b9e1455f-dec4-474d-aba6-8d706668680f";
const imgCheckCircle    = "https://www.figma.com/api/mcp/asset/dfc93277-6411-41d5-894a-c726b035cfba";
const imgUsersThree     = "https://www.figma.com/api/mcp/asset/c2067452-f45d-4c35-8563-b1176f229658";

const days = ["Lun", "Mar", "Mie", "Jue", "Vie"];

const xpSteps = [
  { xp: "10xp",  active: true  },
  { xp: "25xp",  active: true  },
  { xp: "50xp",  active: false },
  { xp: "100xp", active: false },
  { xp: "150xp", active: false },
];

export default function MisionesPage() {
  const [activeDay,    setActiveDay]    = useState("Lun");
  const [modalOpen,    setModalOpen]    = useState(false);
  const user    = useGameStore((s) => s.user);
  const tasks   = useGameStore((s) => s.tasks);
  const missions = useGameStore((s) => s.missions);

  return (
    <main className="relative bg-white min-h-screen pb-[110px]">
      {/* Background gradient */}
      <div className="absolute top-0 left-0 w-full">
        <img src={imgBg} alt="" className="w-full" />
      </div>

      {/* Status bar spacing */}
      <div className="h-[60px]" />

      {/* Header */}
      <div className="relative px-[17px]">
        <h1 className="text-[24px] font-semibold text-white">Misiones</h1>
        <div className="flex justify-between items-center mt-[4px]">
          <span className="text-[16px] text-white">Nivel {user.level} - {user.title}</span>
          <span className="text-[16px] text-white">{user.currentXP} / {user.maxXP} XP</span>
        </div>
        <XpBar heightClass="h-[4px]" trackColorClass="bg-[#d9d9d9]" className="mt-[6px]" />
      </div>

      {/* Desafíos card */}
      <div className="relative mx-[19px] mt-[30px] glass-card px-[18px] pt-[18px] pb-[24px]">
        <div className="flex items-center justify-between mb-[16px]">
          <h2 className="text-[20px] font-semibold text-[#1a1a1a]">Desafíos</h2>
          <div className="bg-[#fde598] rounded-[20px] px-[12px] py-[6px]">
            <span className="text-[12px] text-[#1a1a1a]">Reclamar</span>
          </div>
        </div>

        {/* XP progress tracker */}
        <div className="mb-[16px]">
          {/* Dots + connecting line */}
          <div className="relative flex items-center justify-between">
            {/* Gray full track — behind dots */}
            <div className="absolute left-[12px] right-[12px] h-[3px] bg-[#d9d9d9] rounded-full" />
            {/* Yellow earned track */}
            <div
              className="absolute left-[12px] h-[3px] bg-[#fde598] rounded-full"
              style={{
                width: `calc((100% - 24px) * ${xpSteps.filter(s => s.active).length - 1} / ${xpSteps.length - 1})`,
              }}
            />
            {/* Dot containers — uniform 24px wrapper keeps justify-between spacing exact */}
            {xpSteps.map((step, i) => (
              <div key={i} className="relative z-10 w-[24px] h-[24px] flex items-center justify-center shrink-0">
                <div
                  className="rounded-full"
                  style={{
                    width:      step.active ? "20px" : "12px",
                    height:     step.active ? "20px" : "12px",
                    background: step.active ? "#fde598" : "#d9d9d9",
                    boxShadow:  step.active ? "0 0 0 3px rgba(253,229,152,0.35)" : undefined,
                  }}
                />
              </div>
            ))}
          </div>
          {/* Labels — flex-1 so each label center-aligns with its dot */}
          <div className="flex mt-[4px]">
            {xpSteps.map((step, i) => (
              <span key={i} className="flex-1 text-[10px] text-[#727272] text-center">
                {step.xp}
              </span>
            ))}
          </div>
        </div>

        {/* Challenge cards */}
        <div className="flex flex-col gap-[16px]">
          <div className="glass-card px-[16px] py-[14px] flex items-center gap-[14px]">
            <div className="glass-icon w-[57px] h-[57px] flex items-center justify-center shrink-0" style={{ background: "rgba(253,229,152,0.8)" }}>
              <img src={imgBookBookmark} alt="" className="w-[37px] h-[37px]" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[16px] text-black">Entregar un TP</p>
              <p className="text-[12px] text-[#727272] mt-[2px]">Entregá un trabajo práctico en tiempo y forma</p>
            </div>
            {missions.find(m => m.id === "entregar-tp")?.completed && (
              <img src={imgCheckCircle} alt="Completado" className="w-[28px] h-[28px] shrink-0" />
            )}
          </div>

          <div className="glass-card px-[16px] py-[14px] flex items-center gap-[14px]">
            <div className="glass-icon w-[57px] h-[57px] flex items-center justify-center shrink-0" style={{ background: "rgba(94,70,150,0.8)" }}>
              <img src={imgUsersThree} alt="" className="w-[37px] h-[37px]" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[16px] text-black">¡Agregá a un colega!</p>
              <p className="text-[12px] text-[#727272] mt-[2px]">Añadí a un compañero y enviale un mensaje de aliento</p>
            </div>
            {missions.find(m => m.id === "agregar-colega")?.completed && (
              <img src={imgCheckCircle} alt="Completado" className="w-[28px] h-[28px] shrink-0" />
            )}
          </div>

          <div className="glass-card px-[16px] py-[14px] flex items-center gap-[14px]">
            <div className="glass-icon w-[57px] h-[57px] flex items-center justify-center shrink-0" style={{ background: "rgba(255,85,52,0.8)" }}>
              <img src={imgFire} alt="" className="w-[37px] h-[37px]" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[16px] text-black">Racha mensual</p>
              <p className="text-[12px] text-[#727272] mt-[2px]">Ingresá a la app 30 días seguidos y entregá al menos una tarea al día</p>
            </div>
          </div>
        </div>
      </div>

      {/* Tareas section */}
      <div className="relative px-[17px] mt-[28px]">
        <h2 className="text-[20px] font-semibold text-black">Tareas</h2>

        {/* Day filter */}
        <div className="flex gap-[14px] mt-[12px]">
          {days.map((day) => (
            <button
              key={day}
              onClick={() => setActiveDay(day)}
              className="px-[14px] py-[4px] rounded-[12px] text-[12px] transition-colors cursor-pointer"
              style={{
                background: activeDay === day ? "rgba(94,70,150,0.8)" : "#ccc",
                color:      activeDay === day ? "#f2f2f7" : "#000",
              }}
            >
              {day}
            </button>
          ))}
        </div>

        {tasks.map((task, i) => (
          <TaskCard
            key={task.id}
            taskId={task.id}
            title={task.title}
            subtitle={[task.subject, task.dueDate].filter(Boolean).join(". ")}
            progress={task.progress}
            iconSrc={task.iconSrc}
            iconColor={task.iconColor}
            xpReward={task.xpReward}
            className={i === 0 ? "mt-[16px]" : "mt-[12px]"}
          />
        ))}

        {tasks.length === 0 && (
          <p className="text-[14px] text-[#727272] text-center mt-[32px]">
            No tenés tareas aún. ¡Agregá una con el botón +!
          </p>
        )}
      </div>

      {/* FAB — add task */}
      <button
        onClick={() => setModalOpen(true)}
        className="fixed bottom-[96px] right-[24px] z-40 w-[56px] h-[56px] rounded-full flex items-center justify-center cursor-pointer shadow-[0px_8px_24px_rgba(94,70,150,0.4)] transition-transform active:scale-95"
        style={{ background: "rgba(94,70,150,0.9)", backdropFilter: "blur(8px)" }}
        aria-label="Agregar tarea"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path d="M12 5V19M5 12H19" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      </button>

      <AddTaskModal open={modalOpen} onClose={() => setModalOpen(false)} />

      <Navbar />
    </main>
  );
}
