// src/components/BiUserRanking.jsx
import { useEffect, useState } from "react";

const API_BASE = "http://localhost:3001";

export default function BiUserRanking() {
  const [ranking, setRanking] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch(`${API_BASE}/logs`);
        const logs = await res.json();

        const counts = new Map();

        logs.forEach((log) => {
          const id = log.user_id || "DESCONHECIDO";
          const name = log.user_name || "Desconhecido";

          if (!counts.has(id)) {
            counts.set(id, { user_id: id, user_name: name, total: 0 });
          }
          counts.get(id).total++;
        });

        const arr = Array.from(counts.values())
          .sort((a, b) => b.total - a.total)
          .slice(0, 5);

        setRanking(arr);
      } catch (err) {
        console.error("[BiUserRanking] Erro ao carregar:", err);
      } finally {
        setLoading(false);
      }
    }

    load();
  }, []);

  if (loading) return <p className="text-[#3F3F37]">Carregando...</p>;
  if (!ranking.length)
    return <p className="text-[#3F3F37]">Ainda não há acessos registrados.</p>;

  return (
    <div className="h-full flex flex-col text-[#3F3F37]">
      <h2 className="text-xl font-bold mb-2">Usuários com mais registros</h2>

      <ol className="mt-2 space-y-1 text-sm">
        {ranking.map((u, idx) => (
          <div className="flex flex-col mb-3">
            <div>
              <li key={u.user_id + idx} className="flex justify-between">
                <span>
                  <span className="font-bold mr-2">{idx + 1}.</span>
                  {u.user_name}
                </span>
                <span className="font-mono">{u.total}</span>
              </li>
            </div>
            <div className="w-full h-px bg-[#3F3F37] opacity-40"></div>
          </div>
        ))}
      </ol>
    </div>
  );
}
