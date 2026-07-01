import DefaultDropdown from "../common/DefaultDropdown";
import DefaultInput from "../common/DefaultInput";
import { useState } from "react";
import DefaultButton from "../common/DefaultButton";

export default function ControllersForm({ reloadcontrollers }) {
  const [controllerName, setControllerName] = useState("");
  const [controllerIp, setControllerIp] = useState("");
  const [sectors, setSectors] = useState([]);
  const [selectedSectors, setSelectedSectors] = useState([]);

  function loadSectors() {
    fetch("http://localhost:3001/sectors")
      .then((res) => res.json())
      .then((data) =>
        setSectors(
          data.map((item) => ({
            label: item.nm_sector,
            value: item.id_sector,
          }))
        )
      );
  }

  async function handleRegister() {
    // ============================
    // 1. Testa o IP da controladora
    // ============================
    const ping = await fetch(
      `http://localhost:3001/controllers/ping/${controllerIp}`
    ).then((res) => res.json());

    if (!ping.ok) {
      alert("A controladora não respondeu no IP informado!");
      return;
    }

    // ============================
    // 2. Se está respondendo, cadastrar
    // ============================
    const body = {
      controller_name: controllerName,
      controller_ip: controllerIp,
      sectorIds: selectedSectors,
    };

    const response = await fetch("http://localhost:3001/controllers", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    await response.json();
    reloadcontrollers();

    setControllerName("");
    setControllerIp("");
    setSelectedSectors([]);
  }

  return (
    <div className="rounded-4xl shadow-2xlp-5">
      <h1 className="font-bold text-[#3F3F37] text-4xl">
        Cadastro de Controladoras
      </h1>
      <hr className="mt-6 mb-6 border-[#494331]" />

      <div className="grid grid-cols-2 gap-y-8">
        <DefaultInput
          title="Nome da controladora"
          value={controllerName}
          onChange={(e) => setControllerName(e.target.value)}
        />

        <DefaultInput
          title="IP da controladora"
          value={controllerIp}
          onChange={(e) => setControllerIp(e.target.value)}
        />

        <DefaultDropdown
          title="Setores"
          type="multiple"
          handleOpenDropdown={loadSectors}
          options={sectors}
          value={selectedSectors}
          onChange={setSelectedSectors}
        />

        <DefaultButton title="CADASTRAR" handleOnClick={handleRegister} />
      </div>
    </div>
  );
}
