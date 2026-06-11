"use client";

import { useState, useEffect } from "react";

export type TaskStatus = "sin-empezar" | "en-curso" | "terminado";

const STATUS_CYCLE: TaskStatus[] = ["sin-empezar", "en-curso", "terminado"];
const STORAGE_KEY = "maimotracks:task-status";

function read(taskId: string): TaskStatus {
  if (typeof window === "undefined") return "en-curso";
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const data = JSON.parse(raw) as Record<string, TaskStatus>;
      if (data[taskId]) return data[taskId];
    }
  } catch {}
  return "en-curso";
}

function write(taskId: string, status: TaskStatus) {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const data = raw ? (JSON.parse(raw) as Record<string, TaskStatus>) : {};
    data[taskId] = status;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {}
}

export function useTaskStatus(taskId: string) {
  const [status, setStatus] = useState<TaskStatus>("en-curso");

  useEffect(() => {
    setStatus(read(taskId));
  }, [taskId]);

  function advance(): TaskStatus {
    const next = STATUS_CYCLE[(STATUS_CYCLE.indexOf(status) + 1) % STATUS_CYCLE.length];
    setStatus(next);
    write(taskId, next);
    return next;
  }

  return { status, advance };
}
