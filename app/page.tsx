"use client";

import Navbar from "@/components/Navbar";
import TaskCard from "@/components/TaskCard";
import XpBar from "@/components/XpBar";
import { useGameStore } from "@/store/useGameStore";

const imgBg = "/bg-aura.svg";
const imgRacha = "https://www.figma.com/api/mcp/asset/ce8c0953-40c7-4641-b1dd-d22127be854c";
const imgPalette = "https://www.figma.com/api/mcp/asset/2e65907d-efa5-4c12-aaea-2267377671a1";
const imgGameController = "https://www.figma.com/api/mcp/asset/31a942df-f752-4938-897c-32d23ec215c4";

export default function HomePage() {
  const user = useGameStore((s) => s.user);
  const streak = useGameStore((s) => s.streak);
  const xpPercent = Math.round((user.currentXP / user.maxXP) * 100);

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
        <h1 className="text-[28px] font-semibold text-white tracking-[0.38px] leading-[34px]">
          Bienvenida, {user.name}
        </h1>

        {/* Level + XP */}
        <div className="flex justify-between items-center mt-[4px]">
          <span className="text-[16px] text-white">Nivel {user.level} - {user.title}</span>
          <span className="text-[16px] text-white">{user.currentXP} / {user.maxXP} XP</span>
        </div>
        {/* XP Bar */}
        <XpBar heightClass="h-[6px]" trackColorClass="bg-[#d7b9c7]" className="mt-[6px]" />
      </div>

      {/* Racha circle */}
      <div className="relative flex justify-center mt-[20px]">
        <div className="relative w-[202px] h-[202px]">
          {/* Fill + Shadow */}
          <div className="absolute inset-0 rounded-[296px] shadow-[0px_8px_40px_0px_rgba(0,0,0,0.12)]">
            <div className="absolute inset-0 pointer-events-none rounded-[296px]">
              <div className="absolute bg-[rgba(255,255,255,0.65)] inset-0 rounded-[296px]" />
              <div className="absolute bg-[#ddd] inset-0 mix-blend-color-burn rounded-[296px]" />
              <div className="absolute bg-[#f7f7f7] inset-0 mix-blend-darken rounded-[296px]" />
            </div>
          </div>
          {/* Text */}
          <div className="absolute inset-0 overflow-hidden rounded-[296px]">
            <p className="absolute top-[22.28%] right-[41.58%] bottom-[36.63%] left-[39.11%] text-[64px] text-[#1a1a1a] leading-normal">
              {streak.current}
            </p>
            <p className="absolute top-[58.91%] right-[26.24%] bottom-[30.69%] left-[24.26%] text-[16px] text-[#727272] whitespace-nowrap">días de racha</p>
          </div>
          {/* Progress ring */}
          <div className="absolute top-[0.1%] right-0 bottom-0 left-[18.77%]">
            <img src={imgRacha} alt="" className="block w-full h-full" />
          </div>
        </div>
      </div>

      {/* Tareas urgentes */}
      <div className="relative px-[17px] mt-[24px]">
        <h2 className="text-[16px] font-semibold text-black">Tareas a hacer urgente!</h2>

        <TaskCard
          taskId="avances-video-arte"
          title="Avances Video Arte"
          subtitle="Arte, Tecnología y Sociedad. Hoy 20:30hs"
          progress={38}
          iconSrc={imgPalette}
          iconColor="rgba(94,70,150,0.8)"
          className="mt-[12px]"
        />
        <TaskCard
          taskId="avances-tp-final"
          title="Avances TP Final"
          subtitle="Sistemas Gamificados. Hoy 18:30hs"
          progress={38}
          iconSrc={imgGameController}
          iconColor="rgba(255,85,52,0.8)"
          className="mt-[12px]"
        />

        {/* Ranking Semanal */}
        <div className="mt-[28px]">
          <h2 className="text-[16px] font-semibold text-black">Ranking Semanal</h2>
          <p className="text-[14px] text-black mt-[2px]">Top 3 de tu comisión</p>
        </div>

        {/* Podium cards — dentro de glass card */}
        <div className="glass-card mt-[16px] px-[16px] py-[20px]">
          <div className="flex justify-around">
            {/* Juana */}
            <div className="flex flex-col items-center">
              <div
                className="w-[100px] h-[100px] rounded-[34px] overflow-hidden shrink-0"
                style={{ boxShadow: "0px 8px 40px 0px rgba(0,0,0,0.12)" }}
              >
                <img src="/char-1.svg" alt="Juana Martínez" className="w-full h-full" />
              </div>
              <p className="text-[14px] font-semibold text-[#1a1a1a] text-center mt-[6px]">
                Juana Martínez
              </p>
              <p className="text-[14px] font-semibold text-[#727272] text-center">490xp</p>
            </div>
            {/* Sol */}
            <div className="flex flex-col items-center">
              <div
                className="w-[100px] h-[100px] rounded-[34px] overflow-hidden shrink-0"
                style={{ boxShadow: "0px 8px 40px 0px rgba(0,0,0,0.12)" }}
              >
                <img src="/char-2.svg" alt="Sol Ganado" className="w-full h-full" />
              </div>
              <p className="text-[14px] font-semibold text-[#1a1a1a] text-center mt-[6px]">
                Sol Ganado
              </p>
              <p className="text-[14px] font-semibold text-[#727272] text-center">490xp</p>
            </div>
            {/* Marco */}
            <div className="flex flex-col items-center">
              <div
                className="w-[100px] h-[100px] rounded-[34px] overflow-hidden shrink-0"
                style={{ boxShadow: "0px 8px 40px 0px rgba(0,0,0,0.12)" }}
              >
                <img src="/char-3.svg" alt="Marco López" className="w-full h-full" />
              </div>
              <p className="text-[14px] font-semibold text-[#1a1a1a] text-center mt-[6px]">
                Marco López
              </p>
              <p className="text-[14px] font-semibold text-[#727272] text-center">550xp</p>
            </div>
          </div>
        </div>
      </div>

      <Navbar />
    </main>
  );
}
