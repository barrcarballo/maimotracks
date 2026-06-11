"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { supabase } from "@/lib/supabase";

// ─── Types ────────────────────────────────────────────────────────────────────

export type TaskStatus = "sin_empezar" | "en_curso" | "terminado";
const STATUS_CYCLE: TaskStatus[] = ["sin_empezar", "en_curso", "terminado"];

export interface Task {
  id: string;
  title: string;
  subject: string;
  dueDate: string;
  status: TaskStatus;
  progress: number;
  iconColor: string;
  iconSrc: string;
  xpReward: number;
}

export interface Mission {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  iconSrc: string;
  iconColor: string;
}

export interface Badge {
  id: string;
  type: string;
  label: string;
  earned: boolean;
  earnedAt?: string;
  iconSrc: string;
}

export interface User {
  id?: string;
  name: string;
  email?: string;
  level: number;
  xp: number;
  currentXP: number;
  maxXP: number;
  title: string;
}

// ─── Initial seed data ────────────────────────────────────────────────────────

const INITIAL_USER: User = {
  name: "Bárbara",
  level: 4,
  xp: 150,
  currentXP: 150,
  maxXP: 500,
  title: "Estudiante Avanzada",
};

const INITIAL_TASKS: Task[] = [
  {
    id: "avances-video-arte",
    title: "Avances Video Arte",
    subject: "Arte, Tecnología y Sociedad",
    dueDate: "Hoy 20:30hs",
    status: "en_curso",
    progress: 38,
    iconColor: "rgba(94,70,150,0.8)",
    iconSrc: "https://www.figma.com/api/mcp/asset/2e65907d-efa5-4c12-aaea-2267377671a1",
    xpReward: 50,
  },
  {
    id: "avances-tp-final",
    title: "Avances TP Final",
    subject: "Sistemas Gamificados",
    dueDate: "Hoy 18:30hs",
    status: "en_curso",
    progress: 38,
    iconColor: "rgba(255,85,52,0.8)",
    iconSrc: "https://www.figma.com/api/mcp/asset/31a942df-f752-4938-897c-32d23ec215c4",
    xpReward: 50,
  },
];

const INITIAL_MISSIONS: Mission[] = [
  {
    id: "entregar-tp",
    title: "Entregar un TP",
    description: "Entregá un trabajo práctico en tiempo y forma",
    completed: true,
    iconSrc: "https://www.figma.com/api/mcp/asset/b9e1455f-dec4-474d-aba6-8d706668680f",
    iconColor: "rgba(253,229,152,0.8)",
  },
  {
    id: "agregar-colega",
    title: "¡Agregá a un colega!",
    description: "Añadí a un compañero y enviale un mensaje de aliento",
    completed: true,
    iconSrc: "https://www.figma.com/api/mcp/asset/c2067452-f45d-4c35-8563-b1176f229658",
    iconColor: "rgba(94,70,150,0.8)",
  },
  {
    id: "racha-mensual",
    title: "Racha mensual",
    description: "Ingresá a la app 30 días seguidos y entregá al menos una tarea al día",
    completed: false,
    iconSrc: "https://www.figma.com/api/mcp/asset/f44d0608-93e6-4306-9ca5-1449f81fef8b",
    iconColor: "rgba(255,85,52,0.8)",
  },
];

const INITIAL_BADGES: Badge[] = [
  { id: "insignia-1", type: "study",   label: "Estudioso",  earned: true,  iconSrc: "https://www.figma.com/api/mcp/asset/afa9b710-3c36-4e30-bd66-0438013771df" },
  { id: "insignia-2", type: "social",  label: "Social",     earned: true,  iconSrc: "https://www.figma.com/api/mcp/asset/94ebaa8a-f4ed-4e2b-9806-de68e1d5c299" },
  { id: "insignia-3", type: "early",   label: "Madrugador", earned: true,  iconSrc: "https://www.figma.com/api/mcp/asset/0cfc7cb4-a14f-4379-bc88-16e8db8eca46" },
  { id: "insignia-4", type: "fast",    label: "Veloz",      earned: true,  iconSrc: "https://www.figma.com/api/mcp/asset/18602873-ee4d-4160-ab8e-2f2a9a30bb0a" },
  { id: "insignia-5", type: "perfect", label: "Perfecto",   earned: false, iconSrc: "https://www.figma.com/api/mcp/asset/c3a5ffa9-6be7-4f92-b14a-4a8124e2b9a9" },
  { id: "insignia-6", type: "helper",  label: "Ayudador",   earned: true,  iconSrc: "https://www.figma.com/api/mcp/asset/e2280c03-b6ec-4eec-b919-cb93bf31319f" },
];

// ─── Store interface ──────────────────────────────────────────────────────────

interface GameState {
  user: User;
  streak: { current: number; lastActiveDate: string | null };
  tasks: Task[];
  missions: Mission[];
  badges: Badge[];

  pendingBadge: Badge | null;

  // Actions
  cycleTaskStatus: (taskId: string) => void;
  completeTask: (taskId: string) => void;
  updateStreak: () => void;
  earnBadge: (badgeId: string) => void;
  setPendingBadge: (badge: Badge | null) => void;
  addTask: (data: { title: string; subject: string; dueDate: string; iconColor: string }) => void;
  setUser: (user: Partial<User> & { id: string }) => void;
  setTasks: (tasks: Task[]) => void;
  loadFromSupabase: (userId: string) => Promise<void>;
  syncTaskToSupabase: (taskId: string) => Promise<void>;
  signOut: () => Promise<void>;
}

// ─── Store ────────────────────────────────────────────────────────────────────

export const useGameStore = create<GameState>()(
  persist(
    (set, get) => ({
      user: INITIAL_USER,
      streak: { current: 4, lastActiveDate: null },
      tasks: INITIAL_TASKS,
      missions: INITIAL_MISSIONS,
      badges: INITIAL_BADGES,
      pendingBadge: null,

      cycleTaskStatus: (taskId: string) => {
        const tasks = get().tasks;
        const task = tasks.find((t) => t.id === taskId);
        if (!task) return;

        const idx = STATUS_CYCLE.indexOf(task.status);
        const nextStatus = STATUS_CYCLE[(idx + 1) % STATUS_CYCLE.length];

        set({ tasks: tasks.map((t) => (t.id === taskId ? { ...t, status: nextStatus } : t)) });

        if (nextStatus === "terminado") {
          get().completeTask(taskId);
        }

        get().syncTaskToSupabase(taskId);
      },

      completeTask: (taskId: string) => {
        const task = get().tasks.find((t) => t.id === taskId);
        if (!task) return;

        const { user } = get();
        const newCurrentXP = user.currentXP + task.xpReward;
        const leveledUp = newCurrentXP >= user.maxXP;

        set({
          user: {
            ...user,
            xp: user.xp + task.xpReward,
            currentXP: leveledUp ? newCurrentXP - user.maxXP : newCurrentXP,
            level: leveledUp ? user.level + 1 : user.level,
          },
        });

        // Check if all missions are complete
        const allTasksDone = get().tasks.every((t) => t.status === "terminado");
        if (allTasksDone) {
          set({
            missions: get().missions.map((m) => (m.id === "entregar-tp" ? { ...m, completed: true } : m)),
          });
        }
      },

      updateStreak: () => {
        const today = new Date().toISOString().split("T")[0];
        const { streak } = get();

        if (streak.lastActiveDate === today) return;

        const yesterday = new Date(Date.now() - 86400000).toISOString().split("T")[0];
        const isConsecutive = streak.lastActiveDate === yesterday;

        set({
          streak: {
            current: isConsecutive ? streak.current + 1 : 1,
            lastActiveDate: today,
          },
        });
      },

      earnBadge: (badgeId: string) => {
        const badge = get().badges.find((b) => b.id === badgeId);
        if (!badge || badge.earned) return;
        const updated = { ...badge, earned: true, earnedAt: new Date().toISOString() };
        set({
          badges: get().badges.map((b) => (b.id === badgeId ? updated : b)),
          pendingBadge: updated,
        });
      },

      setPendingBadge: (badge) => set({ pendingBadge: badge }),

      addTask: (data) => {
        const newTask: Task = {
          id: `task-${Date.now()}`,
          title: data.title,
          subject: data.subject,
          dueDate: data.dueDate,
          status: "sin_empezar",
          progress: 0,
          iconColor: data.iconColor,
          iconSrc: "",
          xpReward: 50,
        };
        set({ tasks: [...get().tasks, newTask] });
        get().syncTaskToSupabase(newTask.id);
      },

      setUser: (user) => set({ user: { ...get().user, ...user } }),

      setTasks: (tasks) => set({ tasks }),

      loadFromSupabase: async (userId: string) => {
        try {
          // Load user profile
          const { data: userData } = await supabase
            .from("users")
            .select("*")
            .eq("id", userId)
            .single();

          if (!userData) {
            const { data: { user: authUser } } = await supabase.auth.getUser();
            await supabase.from("users").upsert({
              id: userId,
              email: authUser?.email ?? "",
              name: authUser?.email?.split("@")[0] ?? "user",
              level: 1,
              xp: 0,
              streak: 0,
              last_active_date: null,
            }, { onConflict: "id", ignoreDuplicates: true });
          }

          const record = userData ?? {
            id: userId,
            email: "",
            name: "user",
            level: 1,
            xp: 0,
            streak: 0,
            last_active_date: null,
          };

          set({
            user: {
              id: record.id,
              email: record.email,
              name: record.name,
              level: record.level,
              xp: record.xp,
              currentXP: record.xp % 500,
              maxXP: 500,
              title: getTitleForLevel(record.level),
            },
            streak: {
              current: record.streak ?? 0,
              lastActiveDate: record.last_active_date,
            },
          });

          // Load tasks
          const { data: tasksData } = await supabase
            .from("tasks")
            .select("*")
            .eq("user_id", userId);

          if (tasksData && tasksData.length > 0) {
            set({
              tasks: tasksData.map((t) => ({
                id: t.id,
                title: t.title,
                subject: t.subject,
                dueDate: t.due_date,
                status: t.status as TaskStatus,
                progress: t.progress ?? 0,
                iconColor: t.icon_color ?? "rgba(94,70,150,0.8)",
                iconSrc: t.icon_src ?? "",
                xpReward: t.xp_reward ?? 50,
              })),
            });
          }

          // Load earned badges
          const { data: badgesData } = await supabase
            .from("badges")
            .select("*")
            .eq("user_id", userId);

          if (badgesData && badgesData.length > 0) {
            const earnedTypes = new Set(badgesData.map((b) => b.badge_type));
            set({
              badges: get().badges.map((b) => ({
                ...b,
                earned: earnedTypes.has(b.type),
                earnedAt: badgesData.find((db) => db.badge_type === b.type)?.earned_at,
              })),
            });
          }
        } catch {
          // Network error or tables not set up yet — keep local data
        }
      },

      syncTaskToSupabase: async (taskId: string) => {
        const task = get().tasks.find((t) => t.id === taskId);
        const userId = get().user.id;
        if (!task || !userId) return;

        try {
          await supabase.from("tasks").upsert({
            id: task.id,
            user_id: userId,
            title: task.title,
            subject: task.subject,
            due_date: task.dueDate,
            status: task.status,
            progress: task.progress,
            xp_reward: task.xpReward,
            icon_color: task.iconColor,
            icon_src: task.iconSrc,
          });
        } catch {
          // Silently fail — store is still updated locally
        }
      },

      signOut: async () => {
        await supabase.auth.signOut();
        set({
          user: INITIAL_USER,
          streak: { current: 0, lastActiveDate: null },
          tasks: INITIAL_TASKS,
          missions: INITIAL_MISSIONS,
          badges: INITIAL_BADGES,
        });
      },
    }),
    {
      name: "maimotracks-store",
      partialize: (state) => ({
        user: state.user,
        streak: state.streak,
        tasks: state.tasks,
        missions: state.missions,
        badges: state.badges,
      }),
    }
  )
);

// ─── Helpers ──────────────────────────────────────────────────────────────────

function getTitleForLevel(level: number): string {
  if (level <= 1) return "Estudiante Nuevo";
  if (level <= 2) return "Estudiante Regular";
  if (level <= 3) return "Estudiante Avanzado";
  if (level <= 5) return "Estudiante Avanzada";
  return "Estudiante Élite";
}
