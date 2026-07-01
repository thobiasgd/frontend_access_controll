// src/components/BiAccessBySector.jsx
import { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const API_BASE = "http://localhost:3001";

export default function BiAccessBySector() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadLogs() {
      try {
        const res = await fetch(`${API_BASE}/logs`);
        const logs = await res.json();

        const byController = new Map();

        logs.forEach((log) => {
          const ip = log.controller_ip || "desconhecido";
          byController.set(ip, (byController.get(ip) || 0) + 1);
        });

        const arr = Array.from(byController.entries())
          .map(([controller, total]) => ({ controller, total }))
          .sort((a, b) => b.total - a.total)
          .slice(0, 5);

        setData(arr);
      } catch (err) {
        console.error("[BiAccessBySector] Erro ao carregar:", err);
      } finally {
        setLoading(false);
      }
    }

    loadLogs();
  }, []);

  if (loading) return <p className="text-[#3F3F37]">Carregando...</p>;
  if (!data.length)
    return <p className="text-[#3F3F37]">Ainda não há acessos registrados.</p>;

  return (
    <div className="h-full flex flex-col">
      <h2 className="text-xl font-bold text-[#3F3F37] mb-2">
        Acessos por controladora (top 5)
      </h2>

      <div className="flex-1">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} layout="vertical" margin={{ left: 40 }}>
            <XAxis type="number" allowDecimals={false} />
            <YAxis dataKey="controller" type="category" fontSize={10} />
            <Tooltip />
            <Bar dataKey="total" fill="#DE541E" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
