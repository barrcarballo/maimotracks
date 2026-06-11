import type { Metadata } from "next";
import "./globals.css";
import AuthGuard from "@/components/AuthGuard";

export const metadata: Metadata = {
  title: "MaimoTracks",
  description: "App gamificada para estudiantes universitarios de Maimónides",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className="bg-[#f2f2f7] min-h-screen flex justify-center">
        <div className="w-full max-w-[430px] min-h-screen bg-white relative overflow-hidden">
          <AuthGuard>{children}</AuthGuard>
        </div>
      </body>
    </html>
  );
}
