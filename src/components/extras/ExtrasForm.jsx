import { useState, useCallback } from "react";
import DefaultDropdown from "../common/DefaultDropdown";
import DefaultDateSelector from "../common/DefaultDateSelector";
import DefaultHourSelector from "../common/DefaultHourSelector";
import DefaultButton from "../common/DefaultButton";

export default function ExtrasForm({ users = [], reloadExtras }) {
  const [selectedUser, setSelectedUser] = useState("");
  const [isRange, setIsRange] = useState(false);

  const [dateStart, setDateStart] = useState("");
  const [dateEnd, setDateEnd] = useState("");

  const [hourStart, setHourStart] = useState("");
  const [hourEnd, setHourEnd] = useState("");

  const handleRegister = useCallback(async () => {
    if (!selectedUser) return alert("Selecione um usuário.");
    if (!dateStart) return alert("Selecione a data inicial.");
    if (!hourStart || !hourEnd)
      return alert("Selecione horário inicial e final.");

    const body = {
      user_id: selectedUser,
      start_date: dateStart,
      end_date: isRange ? dateEnd : dateStart,
      start_time: hourStart,
      end_time: hourEnd,
      is_range: isRange ? 1 : 0,
    };

    try {
      const res = await fetch("http://localhost:3001/extra-hours", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      const data = await res.json();
      if (!data.success) {
        alert("Erro ao salvar horas extras.");
        return;
      }

      setSelectedUser("");
      setIsRange(false);
      setDateStart("");
      setDateEnd("");
      setHourStart("");
      setHourEnd("");

      reloadExtras && reloadExtras();
    } catch (err) {
      console.error(err);
    }
  }, [
    selectedUser,
    isRange,
    dateStart,
    dateEnd,
    hourStart,
    hourEnd,
    reloadExtras,
  ]);

  const usersOptions = users.map((u) => ({
    label: `${u.user_name} (${u.user_id})`,
    value: u.user_id,
  }));

  return (
    <div className="rounded-4xl shadow-2xl p-5 h-95">
      <h1 className="font-bold text-[#3F3F37] text-4xl mb-6">
        Cadastro de Horas Extras
      </h1>

      <hr className="border-[#494331] mb-10" />

      {/* === GRID PRINCIPAL 2x3 === */}
      <div className="grid grid-cols-3 gap-10">
        {/* Usuário */}
        <DefaultDropdown
          title="Usuário"
          options={usersOptions}
          value={selectedUser}
          onChange={setSelectedUser}
          type="single"
        />

        {/* Data inicial */}
        <DefaultDateSelector
          title="Data inicial"
          value={dateStart}
          onChange={setDateStart}
        />

        {/* Data final + Toggle */}
        <div>
          <div className="flex items-center gap-3 mb-1">
            <label className="ml-1 text-[#3F3F37] font-bold">Data final</label>

            {/* ==== TOGGLE CUSTOMIZADO ==== */}
            <div
              onClick={() => setIsRange(!isRange)}
              className={`
        w-12 h-6 flex items-center rounded-full p-1 cursor-pointer 
        transition-all duration-300
        ${isRange ? "bg-[#DE541E]" : "bg-[#a8a693]"}
      `}
            >
              <div
                className={`
          bg-white w-4 h-4 rounded-full shadow-md transform duration-300
          ${isRange ? "translate-x-6" : "translate-x-0"}
        `}
              ></div>
            </div>
          </div>

          <DefaultDateSelector
            value={dateEnd}
            onChange={setDateEnd}
            className={isRange ? "" : "opacity-40 pointer-events-none"}
          />
        </div>

        {/* Horário inicial */}
        <DefaultHourSelector
          title="Horário inicial"
          value={hourStart}
          onChange={setHourStart}
        />

        {/* Horário final */}
        <DefaultHourSelector
          title="Horário final"
          value={hourEnd}
          onChange={setHourEnd}
        />

        {/* Botão cadastrar */}
        <div className="flex items-end">
          <DefaultButton title="CADASTRAR" handleOnClick={handleRegister} />
        </div>
      </div>
    </div>
  );
}
