import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Database types
export interface DbUser {
  id: string;
  email: string;
  name: string;
  level: number;
  xp: number;
  streak: number;
  last_active_date: string | null;
  created_at: string;
}

export interface DbTask {
  id: string;
  user_id: string;
  title: string;
  subject: string;
  due_date: string;
  status: "sin_empezar" | "en_curso" | "terminado";
  progress: number;
  xp_reward: number;
  icon_color: string;
  icon_src: string;
  created_at: string;
}

export interface DbBadge {
  id: string;
  user_id: string;
  badge_type: string;
  earned_at: string;
}
