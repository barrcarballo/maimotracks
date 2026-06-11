import Link from "next/link";
import Navbar from "@/components/Navbar";

const imgBg = "/bg-aura.svg";

const materias = [
  { nombre: "Sistemas Gamificados", codigo: "SG401", estado: "En curso", progreso: 65 },
  { nombre: "Arte, Tecnología y Sociedad", codigo: "ATS402", estado: "En curso", progreso: 38 },
  { nombre: "Producción Audiovisual III", codigo: "PA403", estado: "Pendiente", progreso: 0 },
  { nombre: "Proyecto Final", codigo: "PF404", estado: "Pendiente", progreso: 0 },
  { nombre: "Prácticas Profesionalizantes", codigo: "PP405", estado: "Pendiente", progreso: 0 },
];

export default function Materias4toPage() {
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
        <Link href="/mapa" className="flex items-center gap-[6px] text-white text-[14px] mb-[8px] opacity-80">
          ← Volver
        </Link>
        <h1 className="text-[24px] font-semibold text-white">4to año</h1>
        <p className="text-[16px] text-white opacity-80 mt-[2px]">Lic. Tecnología Multimedial</p>
      </div>

      {/* Materias list */}
      <div className="relative px-[19px] mt-[24px] flex flex-col gap-[12px]">
        {materias.map((materia) => (
          <div key={materia.codigo} className="glass-card px-[20px] py-[18px]">
            <div className="flex items-center justify-between gap-[12px]">
              <div className="flex-1 min-w-0">
                <p className="text-[14px] font-medium text-[#1a1a1a]">{materia.nombre}</p>
                <p className="text-[12px] text-[#727272] mt-[2px]">{materia.codigo}</p>
              </div>
              <div
                className="shrink-0 rounded-[20px] px-[10px] py-[4px]"
                style={{
                  background: materia.estado === "En curso"
                    ? "rgba(253,229,152,0.8)"
                    : "rgba(120,120,128,0.16)",
                }}
              >
                <span className="text-[12px] text-[#1a1a1a]">{materia.estado}</span>
              </div>
            </div>
            {materia.progreso > 0 && (
              <div className="relative mt-[10px] h-[4px] rounded-[20px] bg-white">
                <div
                  className="absolute left-0 top-0 h-full rounded-[20px] bg-[#fde598]"
                  style={{ width: `${materia.progreso}%` }}
                />
              </div>
            )}
          </div>
        ))}
      </div>

      <Navbar />
    </main>
  );
}
