"use client";

import { useState } from "react";
import { useGameStore } from "@/store/useGameStore";

const ICON_COLORS = [
  { label: "Morado",    value: "rgba(94,70,150,0.8)",   ring: "#5E4696" },
  { label: "Coral",     value: "rgba(255,85,52,0.8)",   ring: "#FF5534" },
  { label: "Amarillo",  value: "rgba(253,229,152,0.8)", ring: "#b89a00" },
  { label: "Gris",      value: "rgba(120,120,128,0.35)",ring: "#808080" },
];

function formatDate(iso: string): string {
  const [, m, d] = iso.split("-");
  const months = ["Ene","Feb","Mar","Abr","May","Jun","Jul","Ago","Sep","Oct","Nov","Dic"];
  return `${d} ${months[parseInt(m, 10) - 1]}`;
}

interface Props {
  open: boolean;
  onClose: () => void;
}

export default function AddTaskModal({ open, onClose }: Props) {
  const addTask = useGameStore((s) => s.addTask);
  const [title,     setTitle]     = useState("");
  const [subject,   setSubject]   = useState("");
  const [date,      setDate]      = useState("");
  const [time,      setTime]      = useState("");
  const [iconColor, setIconColor] = useState(ICON_COLORS[0].value);

  if (!open) return null;

  function reset() {
    setTitle(""); setSubject(""); setDate(""); setTime("");
    setIconColor(ICON_COLORS[0].value);
  }

  function handleSubmit() {
    if (!title.trim()) return;
    let dueDate = "Próximamente";
    if (date && time) dueDate = `${formatDate(date)} ${time}hs`;
    else if (date)    dueDate = formatDate(date);
    addTask({ title: title.trim(), subject: subject.trim(), dueDate, iconColor });
    reset();
    onClose();
  }

  return (
    <div
      className="fixed inset-0 z-[200] flex items-end justify-center modal-overlay"
      style={{ background: "rgba(0,0,0,0.45)" }}
      onClick={onClose}
    >
      <div
        className="w-full max-w-[430px] sheet-panel flex flex-col"
        style={{
          maxHeight: "82vh",
          background: "rgba(255,255,255,0.95)",
          backdropFilter: "blur(16px)",
          borderTopLeftRadius: "34px",
          borderTopRightRadius: "34px",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Fixed header */}
        <div className="px-[24px] pt-[10px] shrink-0">
          <div className="w-[40px] h-[4px] rounded-full bg-[#d9d9d9] mx-auto mb-[22px]" />
          <h2 className="text-[20px] font-semibold text-[#1a1a1a] mb-[20px]">Nueva tarea</h2>
        </div>

        {/* Scrollable form */}
        <div className="flex-1 overflow-y-auto px-[24px]">
          <div className="flex flex-col gap-[12px] pb-[8px]">
            <input
              placeholder="Título *"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-[16px] py-[13px] rounded-[16px] bg-white border border-[#e0e0e0] text-[14px] text-[#1a1a1a] outline-none focus:border-[#5e4696] transition-colors"
            />
            <input
              placeholder="Materia"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="w-full px-[16px] py-[13px] rounded-[16px] bg-white border border-[#e0e0e0] text-[14px] text-[#1a1a1a] outline-none focus:border-[#5e4696] transition-colors"
            />
            <div className="flex gap-[10px]">
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="flex-1 px-[12px] py-[13px] rounded-[16px] bg-white border border-[#e0e0e0] text-[14px] text-[#1a1a1a] outline-none focus:border-[#5e4696] transition-colors"
              />
              <input
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="flex-1 px-[12px] py-[13px] rounded-[16px] bg-white border border-[#e0e0e0] text-[14px] text-[#1a1a1a] outline-none focus:border-[#5e4696] transition-colors"
              />
            </div>

            {/* Color selector */}
            <div>
              <p className="text-[13px] text-[#727272] mb-[10px]">Color del ícono</p>
              <div className="flex gap-[14px]">
                {ICON_COLORS.map((c) => {
                  const active = iconColor === c.value;
                  return (
                    <button
                      key={c.value}
                      aria-label={c.label}
                      onClick={() => setIconColor(c.value)}
                      className="w-[40px] h-[40px] rounded-full transition-transform duration-150 cursor-pointer"
                      style={{
                        background: c.value,
                        transform: active ? "scale(1.2)" : "scale(1)",
                        boxShadow: active
                          ? `0 0 0 3px white, 0 0 0 5px ${c.ring}`
                          : "0 2px 8px rgba(0,0,0,0.12)",
                      }}
                    />
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Fixed footer — always visible above keyboard / navbar */}
        <div className="px-[24px] pt-[12px] pb-[40px] shrink-0">
          <button
            onClick={handleSubmit}
            disabled={!title.trim()}
            className="w-full py-[14px] rounded-[20px] text-[16px] font-semibold text-[#1a1a1a] disabled:opacity-40 cursor-pointer transition-opacity"
            style={{ background: "#fde598" }}
          >
            Agregar tarea
          </button>
        </div>
      </div>
    </div>
  );
}
