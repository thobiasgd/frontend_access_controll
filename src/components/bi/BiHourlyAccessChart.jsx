// src/components/BiTenMinutesAccessChart.jsx
import { useEffect, useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

const API_BASE = "http://localhost:3001";

// --- Gera 144 intervalos de 10 minutos ---
function createTenMinuteIntervals() {
  const intervals = [];
  for (let h = 0; h < 24; h++) {
    for (let m = 0; m < 60; m += 10) {
      intervals.push({
        time: `${h.toString().padStart(2, "0")}:${m
          .toString()
          .padStart(2, "0")}`,
        total: 0,
      });
    }
  }
  return intervals;
}

// --- Recorta intervalo mínimo necessário do gráfico ---
function sliceToUsedIntervals(data, margin = 1) {
  const used = data
    .map((item, index) => ({ ...item, index }))
    .filter((item) => item.total > 0);

  if (used.length === 0) return data;

  const minIndex = Math.max(0, used[0].index - margin);
  const maxIndex = Math.min(
    data.length - 1,
    used[used.length - 1].index + margin
  );

  return data.slice(minIndex, maxIndex + 1);
}

export default function BiTenMinutesAccessChart() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadLogs() {
      try {
        const res = await fetch(`${API_BASE}/logs`);
        const logs = await res.json();

        let intervals = createTenMinuteIntervals();
        const today = new Date().toISOString().slice(0, 10);

        logs.forEach((log) => {
          if (!log.timestamp) return;
          if (!log.timestamp.startsWith(today)) return;

          const d = new Date(log.timestamp);
          const h = d.getHours();
          const m = d.getMinutes();
          const intervalIndex = h * 6 + Math.floor(m / 10);

          intervals[intervalIndex].total += 1;
        });

        // 🔥 Recorta somente os intervalos utilizados
        intervals = sliceToUsedIntervals(intervals, 1);

        setData(intervals);
      } catch (err) {
        console.error("[BiTenMinutesAccessChart] Erro ao carregar:", err);
      } finally {
        setLoading(false);
      }
    }

    loadLogs();
  }, []);

  if (loading) return <p className="text-[#3F3F37]">Carregando gráfico...</p>;

  return (
    <div className="h-full flex flex-col">
      <h2 className="text-xl font-bold text-[#3F3F37] mb-2">
        Acessos (intervalos de 10 minutos - hoje)
      </h2>

      <div className="flex-1">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="time" fontSize={10} />
            <YAxis allowDecimals={false} />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="total"
              stroke="#DE541E"
              strokeWidth={2}
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
