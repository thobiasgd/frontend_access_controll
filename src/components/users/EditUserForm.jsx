import { useEffect, useState } from "react";
import DefaultDropdown from "../common/DefaultDropdown";
import DefaultInput from "../common/DefaultInput";
import DefaultButton from "../common/DefaultButton";
import ImagePicker from "../common/ImagePicker";

export default function EditUserForm({ userData, reloadUsers, closeModal }) {
  const [shifts, setShifts] = useState([]);
  const [sectors, setSectors] = useState([]);
  const [positionRoles, setPositionRoles] = useState([]);

  const [userName, setUserName] = useState(userData.user_name);
  const [userPassword, setUserPassword] = useState(userData.password);
  const [selectedShift, setSelectedShift] = useState(userData.time_section_id);
  const [selectedPositionRole, setSelectedPositionRole] = useState(
    userData.position_id
  );
  const [selectedSectors, setSelectedSectors] = useState(
    userData.sectorIds || []
  );
  const [selectedUserType, setSelectedUserType] = useState(userData.user_type);
  const [userImage, setUserImage] = useState(null);

  // Carrega dropdowns
  useEffect(() => {
    fetch("http://localhost:3001/shift")
      .then((res) => res.json())
      .then((data) =>
        setShifts(data.map((i) => ({ label: i.label, value: i.id })))
      );

    fetch("http://localhost:3001/position-role")
      .then((res) => res.json())
      .then((data) =>
        setPositionRoles(data.map((i) => ({ label: i.label, value: i.value })))
      );

    fetch("http://localhost:3001/sectors")
      .then((res) => res.json())
      .then((data) =>
        setSectors(
          data.map((i) => ({ label: i.nm_sector, value: i.id_sector }))
        )
      );
  }, []);

  async function handleSave() {
    const body = {
      user_name: userName,
      password: userPassword,
      user_type: selectedUserType,
      position_id: selectedPositionRole,
      time_section_id: selectedShift,
      sectorIds: selectedSectors,
      imageBase64: userImage?.base64 || null,
    };

    const res = await fetch(`http://localhost:3001/users/${userData.user_id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    await res.json();
    reloadUsers();
    closeModal();
  }

  return (
    <div className="p-5">
      <h1 className="font-bold text-[#3F3F37] text-4xl">Editar Usuário</h1>
      <hr className="mt-6 mb-6 border-[#494331]" />

      <div className="grid grid-cols-3 gap-y-8">
        <DefaultInput
          title="Nome do usuário:"
          value={userName}
          onChange={(e) => setUserName(e.target.value)}
        />

        <DefaultInput
          title="Senha do usuário:"
          value={userPassword}
          onChange={(e) => setUserPassword(e.target.value)}
        />

        <DefaultDropdown
          title="Zona de tempo:"
          options={shifts}
          value={selectedShift}
          onChange={setSelectedShift}
        />

        <DefaultDropdown
          title="Cargo:"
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
          title="Setores:"
          type="multiple"
          options={sectors}
          value={selectedSectors}
          onChange={setSelectedSectors}
        />

        <ImagePicker title="Imagem do usuário:" onChange={setUserImage} />

        <DefaultButton title="SALVAR ALTERAÇÕES" handleOnClick={handleSave} />
      </div>
    </div>
  );
}
