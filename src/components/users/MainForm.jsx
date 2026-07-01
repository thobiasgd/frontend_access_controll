import DefaultDropdown from "../common/DefaultDropdown";
import DefaultInput from "../common/DefaultInput";
import { useState } from "react";
import DefaultButton from "../common/DefaultButton";
import ImagePicker from "../common/ImagePicker";

export default function MainForm({ reloadUsers }) {
  const [shifts, setShifts] = useState([]);
  const [sectors, setSectors] = useState([]);
  const [positionRoles, setPositionRoles] = useState([]);

  const [userName, setUserName] = useState("");
  const [userPassword, setUserPassword] = useState("");

  const [selectedShift, setSelectedShift] = useState("");
  const [selectedPositionRole, setSelectedPositionRole] = useState("");
  const [selectedSectors, setSelectedSectors] = useState([]);
  const [selectedUserType, setSelectedUserType] = useState("");

  const [userImage, setUserImage] = useState(null);

  // contador para forçar o React a remontar o ImagePicker (resetar estado interno)
  const [resetKey, setResetKey] = useState(0);

  function resetForm() {
    setUserName("");
    setUserPassword("");
    setSelectedShift("");
    setSelectedPositionRole("");
    setSelectedUserType("");
    setSelectedSectors([]);
    setUserImage(null);

    // força o ImagePicker a ser recriado (state interno volta pro inicial)
    setResetKey((n) => n + 1);
  }

  function loadTimeZones() {
    fetch("http://localhost:3001/shift")
      .then((res) => res.json())
      .then((data) => {
        const mapped = data.map((item) => ({
          label: item.label,
          id: item.id,
          value: item.id,
        }));
        setShifts(mapped);
      });
  }

  function loadPositionRoles() {
    fetch("http://localhost:3001/position-role")
      .then((res) => res.json())
      .then((data) => {
        const mapped = data.map((item) => ({
          label: item.label,
          id: item.id,
          value: item.value,
        }));
        setPositionRoles(mapped);
      });
  }

  function loadSectors() {
    fetch("http://localhost:3001/sectors")
      .then((res) => res.json())
      .then((data) => {
        const mapped = data.map((item) => ({
          label: item.nm_sector,
          id: item.id_sector,
          value: item.id_sector,
        }));
        setSectors(mapped);
      });
  }

  async function handleRegister() {
    const body = {
      user_name: userName,
      password: userPassword,
      user_type: selectedUserType,
      position_id: selectedPositionRole,
      time_section_id: selectedShift,
      sectorIds: selectedSectors,
      imageBase64: userImage?.base64 || null,
    };

    console.log("BODY ENVIADO:", body);

    const response = await fetch("http://localhost:3001/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    const data = await response.json();
    console.log("RESPOSTA:", data);

    alert("Usuário Cadastrado!");
    reloadUsers();
    resetForm();
  }

  return (
    <div className="p-5">
      <h1 className="font-bold text-[#3F3F37] text-4xl">
        Cadastro de Usuários
      </h1>
      <hr className="mt-6 mb-6 border-[#494331]" />

      <div className="grid grid-cols-3 gap-y-8">
        <DefaultInput
          title="Nome do usuário:"
          placeholder="Insira o nome..."
          value={userName}
          onChange={(e) => setUserName(e.target.value)}
        />

        <DefaultInput
          title="Senha do usuário:"
          placeholder="Insira uma senha..."
          value={userPassword}
          onChange={(e) => setUserPassword(e.target.value)}
        />

        <DefaultDropdown
          title="Zona de tempo:"
          handleOpenDropdown={loadTimeZones}
          options={shifts}
          value={selectedShift}
          onChange={setSelectedShift}
        />

        <DefaultDropdown
          title="Cargo:"
          handleOpenDropdown={loadPositionRoles}
          options={positionRoles}
          value={selectedPositionRole}
          onChange={setSelectedPositionRole}
        />

        <DefaultDropdown
          title="Tipo de usuário:"
          options={[
            { label: "Normal", value: 0 },
            { label: "Visitante", value: 1 },
          ]}
          value={selectedUserType}
          onChange={setSelectedUserType}
        />

        <DefaultDropdown
          title="Selecione os setores:"
          type="multiple"
          handleOpenDropdown={loadSectors}
          options={sectors}
          value={selectedSectors}
          onChange={setSelectedSectors}
        />

        <ImagePicker
          key={resetKey} // força reset quando resetKey muda
          title="Imagem do usuário:"
          onChange={setUserImage}
        />

        <DefaultButton title="CADASTRAR" handleOnClick={handleRegister} />
      </div>
    </div>
  );
}
