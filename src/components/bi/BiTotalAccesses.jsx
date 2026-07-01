// src/components/BiTotalAccesses.jsx
import { useEffect, useState } from "react";

const API_BASE = "http://localhost:3001";

export default function BiTotalAccesses() {
  const [totalUsers, setTotalUsers] = useState(0);
  const [totalAccesses, setTotalAccesses] = useState(0);
  const [todayAccesses, setTodayAccesses] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        const [usersRes, logsRes] = await Promise.all([
          fetch(`${API_BASE}/users`),
          fetch(`${API_BASE}/logs`),
        ]);

        const users = await usersRes.json();
        const logs = await logsRes.json();

        setTotalUsers(users.length);
        setTotalAccesses(logs.length);

        const today = new Date().toISOString().slice(0, 10); // "YYYY-MM-DD"
        const todayCount = logs.filter((log) =>
          log.timestamp?.startsWith(today)
        ).length;

        setTodayAccesses(todayCount);
      } catch (err) {
        console.error("[BiTotalAccesses] Erro ao carregar:", err);
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, []);

  if (loading) return <p className="text-[#3F3F37]">Carregando...</p>;

  return (
    <div className="h-full flex flex-col items-center ">
      <h2 className="text-xl font-bold text-[#3F3F37] mb-2">
        Visão Geral Rápida
      </h2>

      <div className="mt-5 flex flex-row gap-7 text-[#3F3F37]">
        <div className="flex flex-col justify-center items-center">
          <p className="text-sm font-semibold text-center">
            Usuários cadastrados
          </p>
          <p className="text-6xl font-bold mt-1">{totalUsers}</p>
        </div>

        <div className="w-px h-35 bg-[#3F3F37] opacity-40"></div>

        <div className="flex flex-col justify-center items-center">
          <p className="text-sm font-semibold text-center">Acessos (total)</p>
          <p className="text-6xl font-bold mt-1">{totalAccesses}</p>
        </div>

        <div className="w-px h-35 bg-[#3F3F37] opacity-40"></div>

        <div className="flex flex-col justify-center items-center">
          <p className="text-sm font-semibold text-center">Acessos hoje</p>
          <p className="text-6xl font-bold mt-1">{todayAccesses}</p>
        </div>
      </div>
    </div>
  );
}
