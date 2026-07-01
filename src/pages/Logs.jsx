import { useEffect, useMemo, useState } from "react";
import Header from "../components/header/Header";
import DefaultInput from "../components/common/DefaultInput";
import DefaultButton from "../components/common/DefaultButton";
import DefaultDateSelector from "../components/common/DefaultDateSelector";
import DefaultHourSelector from "../components/common/DefaultHourSelector";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

export default function Logs() {
  const [logs, setLogs] = useState([]);
  const [search, setSearch] = useState("");

  const [selectedDate, setSelectedDate] = useState(""); // "YYYY-MM-DD"
  const [hourStart, setHourStart] = useState(""); // "HH:MM"
  const [hourEnd, setHourEnd] = useState(""); // "HH:MM"

  function resetFilters() {
    setSearch("");
    setSelectedDate("");
    setHourStart("");
    setHourEnd("");
  }

  useEffect(() => {
    fetch("http://localhost:3001/logs")
      .then((res) => res.json())
      .then((data) => {
        const filtered = data.filter((l) => l.user_name !== null);
        setLogs(filtered);
      })
      .catch((err) => console.error(err));
  }, []);

  function colorRow(auth) {
    switch (auth) {
      case "AUTHORIZED":
        return "bg-green-100";
      case "DENIED":
        return "bg-red-100";
      default:
        return "bg-orange-100";
    }
  }

  // Helpers
  function dateKeyLocal(d) {
    // retorna "YYYY-MM-DD" no fuso local
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  function minutesFromHHMM(hhmm) {
    if (!hhmm) return null;
    const [h, m] = hhmm.split(":").map(Number);
    if (Number.isNaN(h) || Number.isNaN(m)) return null;
    return h * 60 + m;
  }

  const filteredLogs = useMemo(() => {
    const t = search.trim().toLowerCase();
    const startMin = minutesFromHHMM(hourStart);
    const endMin = minutesFromHHMM(hourEnd);

    return logs.filter((log) => {
      // 1) filtro texto
      const textOk =
        !t ||
        log.user_name?.toLowerCase().includes(t) ||
        String(log.user_id ?? "")
          .toLowerCase()
          .includes(t) ||
        String(log.controller_ip ?? "")
          .toLowerCase()
          .includes(t) ||
        String(log.authorization ?? "")
          .toLowerCase()
          .includes(t);

      if (!textOk) return false;

      // 2) tenta parsear timestamp
      const d = new Date(log.timestamp);

      if (Number.isNaN(d.getTime())) {
        // se timestamp não for parseável, não quebra a tela:
        // se tiver filtro de data/hora, descarta; se não tiver, aceita
        return !selectedDate && !hourStart && !hourEnd;
      }

      // 3) filtro por data (se selecionou)
      if (selectedDate) {
        const logDate = dateKeyLocal(d);
        if (logDate !== selectedDate) return false;
      }

      // 4) filtro por range de horário (se preencheu)
      // (se só preencher um lado, vira "a partir de" ou "até")
      const logMin = d.getHours() * 60 + d.getMinutes();

      if (startMin !== null && logMin < startMin) return false;
      if (endMin !== null && logMin > endMin) return false;

      return true;
    });
  }, [logs, search, selectedDate, hourStart, hourEnd]);

  const uniqueUsersCount = useMemo(() => {
    const ids = new Set(
      filteredLogs.map((l) => l.user_id).filter((id) => id), // remove null / undefined
    );
    return ids.size;
  }, [filteredLogs]);

  // ✅ Logs do gráfico: SEMPRE apenas do dia atual
  const todayLogs = useMemo(() => {
    const todayKey = dateKeyLocal(new Date()); // "YYYY-MM-DD" no fuso local
    return filteredLogs.filter((l) => {
      const d = new Date(l.timestamp);
      if (Number.isNaN(d.getTime())) return false;
      return dateKeyLocal(d) === todayKey;
    });
  }, [filteredLogs]);

  // ✅ chartData agora depende de todayLogs (dia atual)
  const chartData = useMemo(() => {
    if (!todayLogs.length) return [];

    const FIVE_MIN = 5 * 60 * 1000;

    const times = todayLogs
      .map((l) => new Date(l.timestamp).getTime())
      .filter((ms) => Number.isFinite(ms));

    if (!times.length) return [];

    const minTs = Math.min(...times);
    const maxTs = Math.max(...times);

    const floor5 = (ms) => Math.floor(ms / FIVE_MIN) * FIVE_MIN;
    const ceil5 = (ms) => Math.ceil(ms / FIVE_MIN) * FIVE_MIN;

    // margem de 5 min e alinhado em múltiplos de 5
    const start = floor5(minTs - FIVE_MIN);
    const end = ceil5(maxTs + FIVE_MIN);

    // prepara bins
    const counts = new Map();
    for (let t = start; t <= end; t += FIVE_MIN) counts.set(t, 0);

    // conta por bin (floor5 coloca no início do bloco de 5 min)
    for (const ms of times) {
      const b = floor5(ms);
      if (counts.has(b)) counts.set(b, counts.get(b) + 1);
    }

    const fmt = new Intl.DateTimeFormat("pt-BR", {
      timeZone: "America/Sao_Paulo",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });

    return Array.from(counts.entries()).map(([t, count]) => ({
      time: fmt.format(new Date(t)), // eixo X (HH:MM)
      count, // eixo Y
    }));
  }, [todayLogs]);

  return (
    <div className="flex flex-col">
      <Header />

      <div className="flex">
        <div className="rounded-4xl bg-[#D6D6B1] h-[750px] w-[1200px] shadow-2xl m-10 p-5">
          <div className="flex justify-between items-center">
            <h1 className="font-bold text-[#3F3F37] text-4xl">
              Histórico de Eventos
            </h1>
          </div>

          <hr className="mt-6 mb-6 border-[#3F3F37]" />

          <div className="overflow-y-auto max-h-[600px]">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#bfbf98]">
                  <th className="p-2 border border-[#878472]">Nome</th>
                  <th className="p-2 border border-[#878472]">ID</th>
                  <th className="p-2 border border-[#878472]">IP</th>
                  <th className="p-2 border border-[#878472]">Status</th>
                  <th className="p-2 border border-[#878472]">Horário</th>
                </tr>
              </thead>

              <tbody>
                {filteredLogs.map((log) => (
                  <tr
                    key={log.id_log}
                    className={`hover:bg-[#c7c7a6] transition-colors cursor-pointer ${colorRow(
                      log.authorization,
                    )}`}
                  >
                    <td className="p-2 border border-[#878472]">
                      {log.user_name ?? "—"}
                    </td>
                    <td className="p-2 border border-[#878472]">
                      {log.user_id}
                    </td>
                    <td className="p-2 border border-[#878472]">
                      {log.controller_ip}
                    </td>
                    <td className="p-2 border border-[#878472]">
                      {log.authorization}
                    </td>
                    <td className="p-2 border border-[#878472]">
                      {new Date(log.timestamp).toLocaleString("pt-BR", {
                        timeZone: "America/Sao_Paulo",
                      })}
                    </td>
                  </tr>
                ))}

                {filteredLogs.length === 0 && (
                  <tr>
                    <td
                      colSpan="5"
                      className="text-center p-4 text-[#3F3F37] font-semibold"
                    >
                      Nenhum evento encontrado.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className="rounded-4xl bg-[#D6D6B1] h-[750px] w-[590px] shadow-2xl mt-10 p-5 flex flex-col">
          <div className="flex justify-between items-center">
            <h1 className="font-bold text-[#3F3F37] text-4xl">Filtros</h1>
            <div className="text-right">
              <h1>Total de registros: {filteredLogs.length}</h1>
              <h1>Total de pessoas: {uniqueUsersCount}</h1>
            </div>
          </div>
          <hr className="mt-6 mb-6 border-[#3F3F37]" />

          <div className="grid grid-cols-2 gap-6 place-items-center ">
            <DefaultInput
              title="Nome"
              type="text"
              placeholder="Pesquisar..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <DefaultDateSelector
              title="Selecione a data"
              value={selectedDate}
              onChange={setSelectedDate}
            />

            <DefaultHourSelector
              title="Horário inicial"
              value={hourStart}
              onChange={setHourStart}
            />

            <DefaultHourSelector
              title="Horário final"
              value={hourEnd}
              onChange={setHourEnd}
            />
          </div>

          <hr className="mt-9 mb-6 border-[#3F3F37]" />

          <div className="flex justify-end mr-7">
            <DefaultButton
              title="Resetar Filtros"
              handleOnClick={resetFilters}
            />
          </div>

          <div className="mt-auto h-[220px] w-full pr-8">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis
                  dataKey="time"
                  interval="preserveStartEnd"
                  stroke="#3F3F37"
                  tick={{ fill: "#3F3F37" }}
                />
                <YAxis
                  allowDecimals={false}
                  stroke="#3F3F37"
                  tick={{ fill: "#3F3F37" }}
                />
                <Tooltip />
                <Bar dataKey="count" fill="#DE541E" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
