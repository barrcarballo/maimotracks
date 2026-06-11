"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const imgHouse = "https://www.figma.com/api/mcp/asset/05c9dbca-2df5-4de2-9d38-994569047ae5";
const imgTrophy = "https://www.figma.com/api/mcp/asset/31f0c957-234c-40b5-a7ea-b459994b4f17";
const imgUsers = "https://www.figma.com/api/mcp/asset/b7a40a59-1632-44c8-8384-418d53cbc4f3";
const imgMap = "https://www.figma.com/api/mcp/asset/f05d670d-b9bb-436c-9843-f43901840a6b";
const imgUser = "https://www.figma.com/api/mcp/asset/76f128c6-b1fb-4109-8d0c-0d7a7f32a94e";

const tabs = [
  { label: "Home", href: "/", icon: imgHouse, match: (p: string) => p === "/" },
  { label: "Misiones", href: "/misiones", icon: imgTrophy, match: (p: string) => p.startsWith("/misiones") },
  { label: "Social", href: "/social", icon: imgUsers, match: (p: string) => p.startsWith("/social") },
  { label: "Mapa", href: "/mapa", icon: imgMap, match: (p: string) => p.startsWith("/mapa") },
  { label: "Perfil", href: "/perfil", icon: imgUser, match: (p: string) => p.startsWith("/perfil") },
];

function getActiveColor(pathname: string): string {
  if (pathname === "/") return "rgba(94,70,150,0.8)";
  if (pathname.startsWith("/misiones")) return "rgba(253,229,152,0.8)";
  if (pathname.startsWith("/social")) return "rgba(255,85,52,0.8)";
  if (pathname.startsWith("/mapa")) return "rgba(253,229,152,0.8)";
  if (pathname.startsWith("/perfil")) return "rgba(94,70,150,0.8)";
  return "rgba(94,70,150,0.8)";
}

export default function Navbar() {
  const pathname = usePathname();
  const activeColor = getActiveColor(pathname);
  const isYellow = activeColor === "rgba(253,229,152,0.8)";

  return (
    <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] px-[25px] pb-[25px] pt-[16px] z-50">
      <div className="liquid-glass-navbar flex items-center px-[10px]">
        {tabs.map((tab) => {
          const isActive = tab.match(pathname);
          return (
            <Link
              key={tab.href}
              href={tab.href}
              className="flex-1 flex flex-col items-center gap-[1px] py-[7px] pt-[6px] px-[8px] relative"
            >
              {isActive && (
                <span
                  className="absolute inset-0 rounded-[100px]"
                  style={{ backgroundColor: activeColor }}
                />
              )}
              <img
                src={tab.icon}
                alt={tab.label}
                className="relative w-[28px] h-[28px] shrink-0"
                style={{
                  filter: isActive
                    ? isYellow
                      ? "brightness(0)"
                      : "brightness(0) invert(1)"
                    : undefined,
                }}
              />
              <span
                className="relative text-[10px] font-semibold leading-[12px] text-center w-full"
                style={{
                  color: isActive ? (isYellow ? "#1a1a1a" : "#f2f2f7") : "#727272",
                }}
              >
                {tab.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
