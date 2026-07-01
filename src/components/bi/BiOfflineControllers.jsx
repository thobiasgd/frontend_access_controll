// src/components/BiOfflineControllers.jsx
import { useEffect, useState } from "react";

const API_BASE = "http://localhost:3001";
const OFFLINE_MINUTES = 10;

export default function BiOfflineControllers() {
  const [offline, setOffline] = useState(0);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch(`${API_BASE}/logs`);
        const logs = await res.json();

        const byController = new Map();

        logs.forEach((log) => {
          const ip = log.controller_ip;
          const ts = log.timestamp;
          if (!ip || !ts) return;

          const time = new Date(ts).getTime();
          const prev = byController.get(ip) || 0;
          if (time > prev) byController.set(ip, time);
        });

        const now = Date.now();
        let offlineCount = 0;

        byController.forEach((lastTime) => {
          const diffMin = (now - lastTime) / 60000;
          if (diffMin > OFFLINE_MINUTES) offlineCount++;
        });

        setTotal(byController.size);
        setOffline(offlineCount);
      } catch (err) {
        console.error("[BiOfflineControllers] Erro ao carregar:", err);
      } finally {
        setLoading(false);
      }
    }

    load();
  }, []);

  if (loading) return <p className="text-[#3F3F37]">Carregando...</p>;
  if (total === 0)
    return (
      <p className="text-[#3F3F37]">
        Ainda não há eventos de nenhuma controladora.
      </p>
    );

  const percent = ((offline / total) * 100).toFixed(1);

  return (
    <div className="h-full flex flex-col justify-between text-[#3F3F37]">
      <h2 className="text-xl font-bold mb-2">Controladoras offline</h2>

      <p className="text-4xl font-bold">{offline}</p>
      <p className="text-sm text-[#494331]">
        de {total} com eventos registrados ({percent}%)
      </p>
      <p className="text-xs mt-2 text-[#494331]">
        Critério: sem registros nos últimos {OFFLINE_MINUTES} minutos.
      </p>
    </div>
  );
}
