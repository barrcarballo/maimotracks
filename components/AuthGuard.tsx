"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { useGameStore } from "@/store/useGameStore";
import BadgeModal from "@/components/BadgeModal";

export default function AuthGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const loadFromSupabase = useGameStore((s) => s.loadFromSupabase);
  const updateStreak = useGameStore((s) => s.updateStreak);
  const pendingBadge = useGameStore((s) => s.pendingBadge);
  const setPendingBadge = useGameStore((s) => s.setPendingBadge);
  const [checking, setChecking] = useState(true);

  const isLoginPage = pathname === "/login";

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!session && !isLoginPage) {
        router.replace("/login");
      } else if (session && isLoginPage) {
        router.replace("/");
      } else if (session && !isLoginPage) {
        loadFromSupabase(session.user.id)
          .then(() => updateStreak())
          .finally(() => setChecking(false));
      } else {
        setChecking(false);
      }
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event) => {
      if (event === "SIGNED_OUT") {
        router.replace("/login");
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  // Show blank while checking auth — except on the login page itself
  if (checking && !isLoginPage) {
    return <div className="min-h-screen bg-white" />;
  }

  return (
    <>
      {children}
      <BadgeModal badge={pendingBadge} onClose={() => setPendingBadge(null)} />
    </>
  );
}
