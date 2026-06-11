"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { useGameStore } from "@/store/useGameStore";

export default function LoginPage() {
  const router = useRouter();
  const loadFromSupabase = useGameStore((s) => s.loadFromSupabase);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit() {
    if (!email || !password) return;
    setLoading(true);
    setError("");

    try {
      if (mode === "login") {
        const { data, error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        if (data.user) {
          await loadFromSupabase(data.user.id);
          router.replace("/");
        }
      } else {
        const { data, error } = await supabase.auth.signUp({ email, password });
        if (error) throw error;
        if (data.user) {
          await supabase.from("users").upsert({
            id: data.user.id,
            email: data.user.email,
            name: email.split("@")[0],
            level: 1,
            xp: 0,
            streak: 0,
            last_active_date: null,
          }, { onConflict: "id", ignoreDuplicates: true });
          await loadFromSupabase(data.user.id);
          router.replace("/");
        }
      }
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Error inesperado");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="relative min-h-screen bg-white flex flex-col items-center justify-center px-[24px]">
      {/* Background aura */}
      <div className="absolute top-0 left-0 w-full">
        <img src="/bg-aura.svg" alt="" className="w-full" />
      </div>

      {/* Logo */}
      <div className="relative text-center mb-[40px]">
        <h1 className="text-[36px] font-semibold text-white tracking-tight">MaimoTracks</h1>
        <p className="text-[15px] text-white mt-[4px] opacity-90">Tu app de gamificación universitaria</p>
      </div>

      {/* Form card */}
      <div className="relative w-full glass-card px-[24px] py-[32px]">
        <h2 className="text-[20px] font-semibold text-[#1a1a1a] mb-[24px]">
          {mode === "login" ? "Iniciar sesión" : "Crear cuenta"}
        </h2>

        {error && (
          <div className="bg-red-50 text-red-600 text-[13px] px-[12px] py-[8px] rounded-[12px] mb-[16px]">
            {error}
          </div>
        )}

        <div className="flex flex-col gap-[14px]">
          <input
            type="email"
            placeholder="Email universitario"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-[16px] py-[13px] rounded-[16px] bg-white border border-[#e0e0e0] text-[14px] text-[#1a1a1a] outline-none focus:border-[#5e4696] transition-colors"
          />
          <input
            type="password"
            placeholder="Contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
            className="w-full px-[16px] py-[13px] rounded-[16px] bg-white border border-[#e0e0e0] text-[14px] text-[#1a1a1a] outline-none focus:border-[#5e4696] transition-colors"
          />
          <button
            onClick={handleSubmit}
            disabled={loading || !email || !password}
            className="w-full py-[14px] rounded-[16px] text-[16px] font-semibold text-[#1a1a1a] disabled:opacity-50 cursor-pointer transition-opacity mt-[4px]"
            style={{ background: "#fde598" }}
          >
            {loading ? "Cargando..." : mode === "login" ? "Iniciar sesión" : "Crear cuenta"}
          </button>
        </div>

        <button
          onClick={() => { setMode(mode === "login" ? "signup" : "login"); setError(""); }}
          className="mt-[20px] w-full text-[14px] text-[#5e4696] text-center cursor-pointer underline underline-offset-2"
        >
          {mode === "login" ? "¿No tenés cuenta? Registrate" : "¿Ya tenés cuenta? Iniciá sesión"}
        </button>
      </div>
    </main>
  );
}
