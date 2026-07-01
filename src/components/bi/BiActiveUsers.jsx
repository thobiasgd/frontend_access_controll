// src/components/BiActiveUsers.jsx
import { useEffect, useState } from "react";

const API_BASE = "http://localhost:3001";

export default function BiActiveUsers() {
  const [activeCount, setActiveCount] = useState(0);
  const [totalUsers, setTotalUsers] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const [usersRes, logsRes] = await Promise.all([
          fetch(`${API_BASE}/users`),
          fetch(`${API_BASE}/logs`),
        ]);

        const users = await usersRes.json();
        const logs = await logsRes.json();

        setTotalUsers(users.length);

        const today = new Date().toISOString().slice(0, 10);
        const setIds = new Set();

        logs.forEach((log) => {
          if (!log.timestamp?.startsWith(today)) return;
          if (!log.user_id) return;
          setIds.add(log.user_id);
        });

        setActiveCount(setIds.size);
      } catch (err) {
        console.error("[BiActiveUsers] Erro ao carregar:", err);
      } finally {
        setLoading(false);
      }
    }

    load();
  }, []);

  if (loading) return <p className="text-[#3F3F37]">Carregando...</p>;

  const percent =
    totalUsers > 0 ? ((activeCount / totalUsers) * 100).toFixed(1) : "0.0";

  return (
    <div className="h-full flex flex-col justify-between items-center text-[#3F3F37]">
      <h2 className="text-xl font-bold mb-2">Usuários ativos hoje</h2>

      <p className="text-8xl font-bold">{activeCount}</p>
      <p className="text-sm text-[#494331]">
        de {totalUsers} cadastrados ({percent}%)
      </p>
    </div>
  );
}
