"use client";

import Navbar from "@/components/Navbar";
import XpBar from "@/components/XpBar";
import { useGameStore } from "@/store/useGameStore";

const imgBarb   = "/char-4.svg";
const imgJuana  = "/char-1.svg";
const imgCharact = "/char-2.svg";
const imgLayer1 = "/char-3.svg";

export default function PerfilPage() {
  const user           = useGameStore((s) => s.user);
  const badges         = useGameStore((s) => s.badges);
  const signOut        = useGameStore((s) => s.signOut);
  const setPendingBadge = useGameStore((s) => s.setPendingBadge);

  // Map store badges to the original grid layout (by type)
  const byType = Object.fromEntries(badges.map((b) => [b.type, b]));
  const badgeGrid = [
    [byType.early  ?? null, byType.fast   ?? null, null, null, null],
    [byType.social ?? null, null,                  null, null, null],
    [byType.study  ?? null, byType.helper ?? null, null, null, byType.perfect ?? null],
  ];

  return (
    <main className="relative bg-white min-h-screen pb-[110px]">
      {/* Background gradient */}
      <div className="absolute top-0 left-0 w-full">
        <img src="/bg-aura.svg" alt="" className="w-full" />
      </div>

      {/* Status bar spacing */}
      <div className="h-[60px]" />

      {/* Header */}
      <div className="relative px-[17px]">
        <h1 className="text-[24px] font-semibold text-white">Perfil</h1>
      </div>

      {/* Avatar card */}
      <div className="relative mx-[19px] mt-[16px] glass-card px-[18px] py-[18px] flex items-center gap-[16px]">
        <div className="flex flex-col items-center shrink-0">
          <div
            className="w-[100px] h-[100px] rounded-[34px] overflow-hidden border-2 border-[#fde598]"
            style={{ background: "rgba(120,120,128,0.16)", boxShadow: "0px 8px 40px 0px rgba(0,0,0,0.12)" }}
          >
            <img src={imgBarb} alt={user.name} className="w-full h-full object-contain" />
          </div>
          <p className="text-[10px] text-black text-center mt-[4px]">Editar Avatar</p>
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-[16px] font-medium text-black">{user.name}</p>
          <p className="text-[12px] text-black mt-[2px]">Nivel {user.level} - {user.title}</p>
          <p className="text-[10px] text-black text-right mt-[2px]">{user.currentXP} / {user.maxXP} XP</p>
          <XpBar heightClass="h-[4px]" trackColorClass="bg-white" fillColor="rgba(253,229,152,0.8)" className="mt-[4px]" />
        </div>
      </div>

      {/* Mis insignias */}
      <div className="relative px-[17px] mt-[28px]">
        <h2 className="text-[16px] font-semibold text-white">Mis insignias</h2>
      </div>

      <div className="relative mx-[19px] mt-[12px] glass-card px-[18px] py-[20px]">
        <div className="flex flex-col gap-[12px]">
          {badgeGrid.map((row, rowIdx) => (
            <div key={rowIdx} className="flex gap-[10px]">
              {row.map((badge, colIdx) => (
                <button
                  key={colIdx}
                  disabled={!badge?.earned}
                  onClick={() => badge?.earned && setPendingBadge(badge)}
                  className="w-[62px] h-[62px] rounded-full flex items-center justify-center transition-transform active:scale-95"
                  style={{
                    background: badge ? "transparent" : "rgba(255,255,255,0.65)",
                    boxShadow: "0px 8px 40px 0px rgba(0,0,0,0.12)",
                    opacity: badge && !badge.earned ? 0.35 : 1,
                    cursor: badge?.earned ? "pointer" : "default",
                  }}
                >
                  {badge?.iconSrc && (
                    <img
                      src={badge.iconSrc}
                      alt={badge.label}
                      className="w-full h-full object-contain rounded-full"
                    />
                  )}
                </button>
              ))}
            </div>
          ))}
        </div>
        <p className="text-[11px] text-[#727272] text-center mt-[12px]">
          Tocá una insignia ganada para verla
        </p>
      </div>

      {/* Mis amigos */}
      <div className="relative px-[17px] mt-[28px]">
        <h2 className="text-[16px] text-[#1a1a1a]">Mis amigos</h2>
      </div>

      <div className="relative mx-[19px] mt-[12px] glass-card px-[18px] py-[20px]">
        <div className="flex gap-[12px] justify-center">
          {[imgJuana, imgCharact, imgLayer1].map((img, i) => (
            <div
              key={i}
              className="w-[100px] h-[100px] rounded-[34px] overflow-hidden shrink-0"
              style={{ background: "rgba(120,120,128,0.16)", boxShadow: "0px 8px 40px 0px rgba(0,0,0,0.12)" }}
            >
              <img src={img} alt="" className="w-full h-full object-contain" />
            </div>
          ))}
        </div>
      </div>

      {/* Cerrar sesión */}
      <div className="relative mx-[19px] mt-[16px] glass-card px-[18px] py-[14px] flex items-center justify-center">
        <button
          onClick={() => signOut()}
          className="text-[16px] font-medium text-black cursor-pointer"
        >
          Cerrar Sesión
        </button>
      </div>

      <Navbar />
    </main>
  );
}
