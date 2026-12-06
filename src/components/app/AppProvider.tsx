"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import type { AppData, TabId } from "@/lib/types";
import { createDefaultData } from "@/lib/defaults";
import { clearData, loadData, saveData } from "@/lib/storage";
import { isoDate, nowMinutes, timeToMinutes } from "@/lib/utils";

export type Tone = "success" | "info" | "warning";

export interface ToastItem {
  id: number;
  message: string;
  tone: Tone;
}

interface AppContextValue {
  data: AppData;
  ready: boolean;
  update: (fn: (prev: AppData) => AppData) => void;
  resetFactory: () => void;
  tab: TabId;
  setTab: (tab: TabId) => void;
  adminOpen: boolean;
  openAdmin: () => void;
  closeAdmin: () => void;
  adminUnlocked: boolean;
  setAdminUnlocked: (value: boolean) => void;
  notify: (message: string, tone?: Tone) => void;
  toasts: ToastItem[];
  dismissToast: (id: number) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<AppData>(() => createDefaultData());
  const [ready, setReady] = useState(false);
  const [tab, setTab] = useState<TabId>("home");
  const [adminOpen, setAdminOpen] = useState(false);
  const [adminUnlocked, setAdminUnlocked] = useState(false);
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const dataRef = useRef(data);
  const toastCounter = useRef(0);

  // Wczytanie danych dopiero po zamontowaniu komponentu (brak błędów hydratacji SSR).
  useEffect(() => {
    setData(loadData());
    setReady(true);
  }, []);

  useEffect(() => {
    dataRef.current = data;
  }, [data]);

  // Zapis do localStorage i zastosowanie motywu przy każdej zmianie.
  useEffect(() => {
    if (!ready) return;
    saveData(data);
    document.documentElement.setAttribute("data-theme", data.theme);
  }, [data, ready]);

  const update = useCallback((fn: (prev: AppData) => AppData) => {
    setData((prev) => fn(prev));
  }, []);

  const dismissToast = useCallback((id: number) => {
    setToasts((list) => list.filter((t) => t.id !== id));
  }, []);

  const notify = useCallback(
    (message: string, tone: Tone = "success") => {
      toastCounter.current += 1;
      const id = toastCounter.current;
      setToasts((list) => [...list.slice(-2), { id, message, tone }]);
      window.setTimeout(() => dismissToast(id), 3800);
    },
    [dismissToast],
  );

  const resetFactory = useCallback(() => {
    clearData();
    setData(createDefaultData());
    setTab("home");
    setAdminOpen(false);
    setAdminUnlocked(false);
  }, []);

  const openAdmin = useCallback(() => setAdminOpen(true), []);

  const closeAdmin = useCallback(() => {
    setAdminOpen(false);
    setAdminUnlocked(false);
  }, []);

  // Przypomnienie o przerwie: sprawdzane co 30 sekund, raz dziennie.
  useEffect(() => {
    if (!ready) return;

    const check = () => {
      const { reminder } = dataRef.current;
      if (!reminder.enabled) return;

      const now = new Date();
      const today = isoDate(now);
      if (reminder.lastNotifiedDate === today) return;
      if (nowMinutes(now) < timeToMinutes(reminder.time)) return;

      setData((prev) => ({ ...prev, reminder: { ...prev.reminder, lastNotifiedDate: today } }));
      notify("Czas na krótką przerwę. Weź kilka spokojnych oddechów.", "info");
    };

    check();
    const intervalId = window.setInterval(check, 30000);
    return () => window.clearInterval(intervalId);
  }, [ready, notify]);

  const value = useMemo<AppContextValue>(
    () => ({
      data,
      ready,
      update,
      resetFactory,
      tab,
      setTab,
      adminOpen,
      openAdmin,
      closeAdmin,
      adminUnlocked,
      setAdminUnlocked,
      notify,
      toasts,
      dismissToast,
    }),
    [
      data,
      ready,
      update,
      resetFactory,
      tab,
      adminOpen,
      openAdmin,
      closeAdmin,
      adminUnlocked,
      notify,
      toasts,
      dismissToast,
    ],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppContextValue {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp musi być użyte wewnątrz AppProvider");
  }
  return context;
}
