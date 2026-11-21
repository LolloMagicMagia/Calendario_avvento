// Ottiene l'ora reale da Internet, senza usare l'orologio del computer.
// Prova più fonti in ordine e usa la prima che risponde:
//   1. worldtimeapi.org  (API pubblica dell'ora)
//   2. timeapi.io        (seconda API, di riserva)
//   3. GitHub Pages      (header HTTP "Date" del tuo stesso sito)
// Ritorna l'ora in millisecondi (UTC) oppure lancia un errore se falliscono tutte.

const TIMEOUT_MS = 4000;

async function getWithTimeout(url: string, init?: RequestInit): Promise<Response> {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(url, { cache: "no-store", ...init, signal: ctrl.signal });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return res;
  } finally {
    clearTimeout(timer);
  }
}

async function fromWorldTimeApi(): Promise<number> {
  const res = await getWithTimeout("https://worldtimeapi.org/api/timezone/Europe/Rome");
  const json = await res.json();
  return Number(json.unixtime) * 1000; // unixtime = secondi dal 1970 (UTC)
}

async function fromTimeApiIo(): Promise<number> {
  const res = await getWithTimeout("https://timeapi.io/api/time/current/zone?timeZone=UTC");
  const json = await res.json();
  // es. "2026-11-21T16:40:00.1234567" (UTC, senza "Z"): tengo 3 decimali e aggiungo "Z".
  const iso = String(json.dateTime).replace(/(\.\d{3})\d*$/, "$1");
  return new Date(iso.endsWith("Z") ? iso : iso + "Z").getTime();
}

async function fromOwnSite(): Promise<number> {
  const res = await getWithTimeout(`${window.location.pathname}?t=${Date.now()}`, {
    method: "HEAD",
  });
  const header = res.headers.get("date");
  return header ? new Date(header).getTime() : NaN;
}

export async function fetchServerTime(): Promise<number> {
  for (const source of [fromWorldTimeApi, fromTimeApiIo, fromOwnSite]) {
    try {
      const ms = await source();
      if (Number.isFinite(ms) && ms > 1_700_000_000_000) return ms; // controllo di sanità
    } catch {
      // passa alla fonte successiva
    }
  }
  throw new Error("Nessuna fonte per l'ora ha risposto");
}