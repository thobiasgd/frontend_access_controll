// src/components/BiExtraHoursUsage.jsx
import { useEffect, useState } from "react";

const API_BASE = "http://localhost:3001";

function parseDate(row) {
  if (!row.start_date || !row.start_time) return null;

  // Monta "YYYY-MM-DD HH:MM"
  return new Date(`${row.start_date} ${row.start_time}`);
}

function isSameDay(dateObj) {
  if (!dateObj) return false;

  const today = new Date();
  return (
    dateObj.getFullYear() === today.getFullYear() &&
    dateObj.getMonth() === today.getMonth() &&
    dateObj.getDate() === today.getDate()
  );
}

function isWithinDays(dateObj, days) {
  if (!dateObj) return false;

  const diff = (Date.now() - dateObj.getTime()) / (1000 * 60 * 60 * 24);
  return diff <= days;
}

export default function BiExtraHoursUsage() {
  const [total, setTotal] = useState(0);
  const [today, setToday] = useState(0);
  const [last7, setLast7] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch(`${API_BASE}/extra-hours`);
        const rows = await res.json();

        setTotal(rows.length);

        let t = 0;
        let w = 0;

        rows.forEach((row) => {
          const dateObj = parseDate(row);
          if (!dateObj) return;

          if (isSameDay(dateObj)) t++;
          if (isWithinDays(dateObj, 7)) w++;
        });

        setToday(t);
        setLast7(w);
      } catch (err) {
        console.error("[BiExtraHoursUsage] Erro ao carregar:", err);
      } finally {
        setLoading(false);
      }
    }

    load();
  }, []);

  if (loading) return <p className="text-[#3F3F37]">Carregando...</p>;

  return (
    <div className="h-full flex flex-col justify-between items-center text-[#3F3F37]">
      <h2 className="text-xl font-bold mb-2">Uso de horas extras</h2>

      <div className="flex flex-row gap-9">
        <div className="flex flex-col justify-between items-center">
          <p className="text-sm font-semibold">Solicitações hoje</p>
          <p className="text-8xl font-bold mb-2">{today}</p>
        </div>

        <div className="w-px h-30 bg-[#3F3F37] opacity-40"></div>

        <div className="flex flex-col justify-between items-center">
          <p className="text-sm font-semibold">Últimos 7 dias</p>
          <p className="text-8xl font-bold mb-2">{last7}</p>
        </div>
      </div>

      <p className="text-xs text-[#494331]">Total registrado: {total}</p>
    </div>
  );
}
