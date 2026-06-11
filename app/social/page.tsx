"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import EncouragementSheet, { type Friend } from "@/components/EncouragementSheet";

const imgBg         = "/bg-aura.svg";
const imgCharact    = "/char-3.svg";
const imgJuana      = "/char-1.svg";
const imgLayer1     = "/char-2.svg";
const imgCharact1   = "/char-2.svg";
const imgEnvelopeOpen = "https://www.figma.com/api/mcp/asset/0af2d52c-93e7-47b6-9bef-55741ebaa33a";

const rankingList = [
  { pos: 4,  name: "Juana Martínez",    xp: "470 XP" },
  { pos: 5,  name: "Mariano Rodríguez", xp: "450 XP" },
  { pos: 6,  name: "Lara Conde",        xp: "430 XP" },
  { pos: 7,  name: "Santiago Díaz",     xp: "430 XP" },
  { pos: 8,  name: "Ramiro Ceballos",   xp: "400 XP" },
  { pos: 9,  name: "Luana Paso",        xp: "380 XP" },
  { pos: 10, name: "Abril Loto",        xp: "370 XP" },
];

const FRIENDS: Friend[] = [
  { name: "Juana Martínez", img: imgJuana    },
  { name: "Sol Ganado",     img: imgCharact1 },
  { name: "Lara Conde",     img: imgLayer1   },
];

export default function SocialPage() {
  const [selectedFriend, setSelectedFriend] = useState<Friend | null>(null);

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
        <h1 className="text-[24px] font-semibold text-white">Lic. Tecnología Multimedial</h1>
        <p className="text-[16px] text-white mt-[2px]">Comisión 26311</p>
        <h2 className="text-[24px] font-semibold text-white mt-[20px]">Ranking Anual</h2>
      </div>

      {/* Podium card (top 3) */}
      <div className="relative mx-[19px] mt-[20px] glass-card px-[18px] py-[20px]">
        <div className="flex items-end justify-center gap-[12px]">
          {/* Marco - 1st */}
          <div className="flex flex-col items-center">
            <div
              className="w-[100px] h-[100px] rounded-[34px] overflow-hidden shrink-0 border-2 border-[#ff5534]"
              style={{ boxShadow: "0px 43px 14.65px #ff5534" }}
            >
              <img src={imgCharact} alt="Marco López" className="w-full h-full object-contain" />
            </div>
            <p className="text-[12px] font-semibold text-white text-center mt-[8px]">Marco López</p>
            <p className="text-[12px] font-semibold text-[#d9d9d9] text-center">550 XP</p>
          </div>
          {/* Juana - center (winner) */}
          <div className="flex flex-col items-center -mt-[20px]">
            <div
              className="w-[100px] h-[100px] rounded-[34px] overflow-hidden shrink-0 border-2 border-[#fde598]"
              style={{ boxShadow: "0px 43px 14.65px #fde598" }}
            >
              <img src={imgJuana} alt="Juana Martínez" className="w-full h-full object-contain" />
            </div>
            <p className="text-[12px] font-semibold text-[#1a1a1a] text-center mt-[8px]">Juana Martínez</p>
            <p className="text-[12px] font-semibold text-[#727272] text-center">570 XP</p>
          </div>
          {/* Sol - 3rd */}
          <div className="flex flex-col items-center">
            <div
              className="w-[100px] h-[100px] rounded-[34px] overflow-hidden shrink-0 border-2 border-[#584696]"
              style={{ boxShadow: "0px 43px 14.65px #5e4696" }}
            >
              <img src={imgLayer1} alt="Sol Ganado" className="w-full h-full object-contain" />
            </div>
            <p className="text-[12px] font-semibold text-white text-center mt-[8px]">Sol Ganado</p>
            <p className="text-[12px] font-semibold text-[#d9d9d9] text-center">490 XP</p>
          </div>
        </div>
      </div>

      {/* Full ranking list */}
      <div className="relative mx-[19px] mt-[16px] glass-card px-[18px] py-[16px]">
        {rankingList.map((item, i) => (
          <div key={i} className="flex items-center justify-between py-[4px]">
            <div className="flex items-center gap-[4px]">
              <span className="text-[12px] text-black w-[20px]">{item.pos}.</span>
              <span className="text-[12px] text-black">{item.name}</span>
            </div>
            <span className="text-[10px] text-black">{item.xp}</span>
          </div>
        ))}
      </div>

      {/* Grupo de Estudio card */}
      <div className="relative mx-[19px] mt-[16px] glass-card-white px-[18px] pt-[20px] pb-[18px]">
        <h3 className="text-[16px] font-semibold text-[#1a1a1a]">Grupo de Estudio</h3>
        <p className="text-[14px] text-black mt-[4px]">A veces está bueno estudiar en equipo 😉</p>
        <button
          className="mt-[12px] w-full py-[8px] rounded-[10px] text-[14px] font-semibold text-white cursor-pointer"
          style={{ background: "rgba(255,85,52,0.8)" }}
        >
          Crear grupo
        </button>
      </div>

      {/* ¡Vamos que podés! card */}
      <div className="relative mx-[19px] mt-[16px] glass-card px-[18px] pt-[20px] pb-[18px]">
        <h3 className="text-[16px] font-medium text-black">¡Vamos que podés!</h3>
        <p className="text-[12px] text-black text-center mt-[8px]">
          Enviale ánimos a un amigo que le está costando estudiar...
        </p>
        <div className="flex justify-center gap-[16px] mt-[16px]">
          {FRIENDS.map((friend, i) => (
            <button
              key={i}
              onClick={() => setSelectedFriend(friend)}
              className="flex flex-col items-center gap-[8px] cursor-pointer outline-none transition-transform active:scale-95"
            >
              <div
                className="w-[100px] h-[100px] rounded-[34px] overflow-hidden shrink-0"
                style={{
                  background: "rgba(245,245,245,0.6)",
                  backdropFilter: "blur(12px)",
                  WebkitBackdropFilter: "blur(12px)",
                  boxShadow: "0px 8px 40px 0px rgba(0,0,0,0.12)",
                }}
              >
                <img src={friend.img} alt={friend.name} className="w-full h-full object-contain" />
              </div>
              <img src={imgEnvelopeOpen} alt="" aria-hidden="true" className="w-[22px] h-[22px]" />
            </button>
          ))}
        </div>
      </div>

      <EncouragementSheet
        friend={selectedFriend}
        onClose={() => setSelectedFriend(null)}
      />

      <Navbar />
    </main>
  );
}
