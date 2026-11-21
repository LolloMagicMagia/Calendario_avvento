"use client";
import { useEffect, useState } from "react";
import { fetchServerTime } from "../lib/serverTime";

export type TimeStatus = "loading" | "ok" | "error";

// Ora presa da Internet (vedi lib/serverTime.ts), non dal computer.
// Dopo la sincronizzazione si usa performance.now(), che NON cambia se si
// modifica l'orologio di sistema, quindi cambiare la data sul PC non serve.
export function useNow(): { now: Date | null; status: TimeStatus } {
  const [now, setNow] = useState<Date | null>(null);
  const [status, setStatus] = useState<TimeStatus>("loading");

  useEffect(() => {
    let base: { server: number; perf: number } | null = null;
    let alive = true;

    async function sync() {
      try {
        const server = await fetchServerTime();
        if (!alive) return;
        // Salvo l'ora del server e il contatore interno del browser nello stesso istante.
        base = { server, perf: performance.now() };
        setStatus("ok");
        setNow(new Date(server));
      } catch {
        if (alive && !base) setStatus("error");
      }
    }

    sync();
    const resync = setInterval(sync, 5 * 60 * 1000);
    const tick = setInterval(() => {
      if (base) setNow(new Date(base.server + (performance.now() - base.perf)));
    }, 1000);

    return () => {
      alive = false;
      clearInterval(resync);
      clearInterval(tick);
    };
  }, []);

  return { now, status };
}

const MONTHS = [
  "gennaio", "febbraio", "marzo", "aprile", "maggio", "giugno",
  "luglio", "agosto", "settembre", "ottobre", "novembre", "dicembre",
];

// Data/ora in fuso Europe/Rome, indipendente dal fuso del computer.
function romeParts(d: Date) {
  const parts = new Intl.DateTimeFormat("it-IT", {
    timeZone: "Europe/Rome",
    month: "numeric",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(d);
  const get = (t: string) => Number(parts.find((p) => p.type === t)?.value);
  return { month: get("month"), day: get("day"), hour: get("hour"), minute: get("minute") };
}

/** Giorno dell'avvento "sbloccato": 0 prima di dicembre, 1-24 in dicembre, 24 dopo. */
export function adventDay(now: Date): number {
  const { month, day } = romeParts(now);
  if (month < 12) return 0;
  return Math.min(day, 24);
}

export default function Clock({
  now,
  override,
}: {
  now: Date | null;
  override?: number | null;
}) {
  if (!now) return <div className="clock" />;
  const p = romeParts(now);
  const dayNum = override ?? p.day;
  const month = override != null ? "dicembre" : MONTHS[p.month - 1];
  const time = `${String(p.hour).padStart(2, "0")}:${String(p.minute).padStart(2, "0")}`;
  return (
    <div className="clock">
      <div className="clock-day">
        {dayNum} <span>{month}</span>
      </div>
      <div className="clock-time">{time}</div>
    </div>
  );
}