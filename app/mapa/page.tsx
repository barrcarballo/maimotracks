import Link from "next/link";
import Navbar from "@/components/Navbar";

const imgBg = "/bg-aura.svg";
const imgRacha = "https://www.figma.com/api/mcp/asset/8d96ac6c-b38a-4fe0-bd53-d059894cb018";

const years = [
  { label: "1er año", dark: false, href: null },
  { label: "2do año", dark: false, href: null },
  { label: "3er año", dark: false, href: null },
  { label: "4to año", dark: true, href: "/mapa/4to" },
];

const darkStyle = {
  background: "linear-gradient(90deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.06) 100%), rgba(0,0,0,0.8)",
  boxShadow: "0px 8px 40px 0px rgba(0,0,0,0.12)",
};

const lightStyle = {
  background: "rgba(245,245,245,0.6)",
  backdropFilter: "blur(12px)",
  WebkitBackdropFilter: "blur(12px)",
  boxShadow: "0px 8px 40px 0px rgba(0,0,0,0.12)",
};

export default function MapaPage() {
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
      </div>

      {/* Progress card */}
      <div className="relative mx-[19px] mt-[24px] glass-card px-[18px] py-[20px] flex items-center gap-[18px]">
        <div className="relative w-[119px] h-[119px] shrink-0">
          <div
            className="absolute inset-0 rounded-full"
            style={{ background: "rgba(255,255,255,0.65)", boxShadow: "0px 8px 40px 0px rgba(0,0,0,0.12)" }}
          />
          <img src={imgRacha} alt="" className="absolute inset-0 w-full h-full object-contain" />
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-[24px] font-semibold text-black">85%</span>
          </div>
        </div>
        <div>
          <p className="text-[16px] font-semibold text-black">Tu progreso en la carrera</p>
          <p className="text-[14px] text-black mt-[4px]">¡Lo estas haciendo muy bien!</p>
        </div>
      </div>

      {/* Mapa de carrera label */}
      <div className="relative px-[17px] mt-[28px]">
        <h2 className="text-[20px] font-semibold text-white">Mapa de carrera</h2>
      </div>

      {/* Year cards */}
      <div className="relative px-[19px] mt-[16px] flex flex-col gap-[12px]">
        {years.map((year) => {
          const cardStyle = year.dark ? darkStyle : lightStyle;
          const label = (
            <span className="text-[16px] font-medium" style={{ color: year.dark ? "#f2f2f7" : "#000" }}>
              {year.label}
            </span>
          );

          if (year.href) {
            return (
              <Link
                key={year.label}
                href={year.href}
                className="w-full h-[92px] rounded-[34px] flex items-center justify-center"
                style={cardStyle}
              >
                {label}
              </Link>
            );
          }

          return (
            <button
              key={year.label}
              className="w-full h-[92px] rounded-[34px] flex items-center justify-center"
              style={cardStyle}
            >
              {label}
            </button>
          );
        })}
      </div>

      <Navbar />
    </main>
  );
}
