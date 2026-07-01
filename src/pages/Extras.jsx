import { useEffect, useState, useCallback } from "react";
import Header from "../components/header/Header";

import ExtrasForm from "../components/extras/ExtrasForm";
import ExtrasList from "../components/extras/ExtrasList";

export default function Extras() {
  const [users, setUsers] = useState([]);
  const [extras, setExtras] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Carregar usuários
  const loadUsers = useCallback(async () => {
    try {
      const res = await fetch("http://localhost:3001/users");
      const data = await res.json();
      setUsers(data);
    } catch (err) {
      console.error("Erro ao carregar usuários:", err);
    }
  }, []);

  // Carregar horas extras
  const loadExtraHours = useCallback(async () => {
    try {
      const res = await fetch("http://localhost:3001/extra-hours");
      const data = await res.json();
      setExtras(data);
    } catch (err) {
      console.error("Erro ao carregar horas extras:", err);
    }
  }, []);

  // Carregamento inicial
  useEffect(() => {
    async function init() {
      await loadUsers();
      await loadExtraHours();
    }
    init();
  }, [loadUsers, loadExtraHours]);

  return (
    <div className="flex flex-col">
      <Header />

      <div className="flex">
        {/* Só a lista na tela principal */}
        <ExtrasList
          extras={extras}
          reloadExtras={loadExtraHours}
          openModal={() => setIsModalOpen(true)}
        />
      </div>

      {/* MODAL COM O FORM */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
          <div className="bg-[#D6D6B1] rounded-3xl shadow-2xl w-[820px] max-h-[90vh] overflow-y-auto relative">
            {/* Botão de fechar */}
            <button
              className="absolute top-4 right-4 text-[#3F3F37] text-3xl font-bold hover:text-black"
              onClick={() => setIsModalOpen(false)}
            >
              x
            </button>

            <ExtrasForm
              users={users}
              reloadExtras={() => {
                loadExtraHours();
                setIsModalOpen(false); // fecha modal ao cadastrar
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
}
