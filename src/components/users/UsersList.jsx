import DefaultInput from "../common/DefaultInput";
import { useState } from "react";
import { Trash2, Plus } from "lucide-react";

export default function UsersList({ users = [], reloadUsers, openModal }) {
  const [search, setSearch] = useState("");

  async function handleDelete(id) {
    const confirmDelete = window.confirm(
      `Tem certeza que deseja excluir o usuário ${id}?`
    );
    if (!confirmDelete) return;

    try {
      const res = await fetch(`http://localhost:3001/users/${id}`, {
        method: "DELETE",
      });

      if (!res.ok) {
        console.error("Erro ao excluir:", await res.text());
        return;
      }

      if (reloadUsers) reloadUsers();
    } catch (err) {
      console.error("Erro ao excluir usuário:", err);
    }
  }

  const filtered = users.filter((user) => {
    const t = search.toLowerCase();
    return (
      user.user_name?.toLowerCase().includes(t) ||
      user.user_id?.toLowerCase().includes(t) ||
      String(user.position_name)?.toLowerCase().includes(t) ||
      String(user.shift_label)?.toLowerCase().includes(t)
    );
  });

  return (
    <div className="rounded-4xl bg-[#D6D6B1] h-[750px] w-[1000px] shadow-2xl m-10 p-5">
      <div className="flex justify-between items-center">
        {/* TÍTULO + BOTÃO */}
        <div className="flex items-center gap-4">
          <h1 className="font-bold text-[#3F3F37] text-4xl">
            Lista de Usuários
          </h1>

          {/* BOTÃO DE ABRIR MODAL DE CRIAÇÃO */}
          <button
            onClick={() => openModal(null)}
            className="
              flex justify-center items-center 
              bg-[#3F3F37] text-[#D6D6B1]
              rounded-full 
              w-8 h-8
              transition-all
              shadow-[3px_3px_0px_#DE541E]
              hover:shadow-none hover:translate-x-[3px] hover:translate-y-[3px]
              active:translate-x-[3px] active:translate-y-[3px]
              cursor-pointer
            "
          >
            <Plus size={22} />
          </button>
        </div>

        <DefaultInput
          placeholder="Pesquisar..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <hr className="mt-6 mb-6 border-[#3F3F37]" />

      <div className="overflow-y-auto max-h-[600px]">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-[#bfbf98]">
              <th className="p-2 border border-[#878472]">Nome</th>
              <th className="p-2 border border-[#878472]">ID</th>
              <th className="p-2 border border-[#878472]">Senha</th>
              <th className="p-2 border border-[#878472]">Tipo</th>
              <th className="p-2 border border-[#878472]">Cargo</th>
              <th className="p-2 border border-[#878472]">Turno</th>
              <th className="p-2 border border-[#878472] text-center">Ações</th>
            </tr>
          </thead>

          <tbody>
            {filtered.map((user) => (
              <tr
                key={user.user_id}
                className="odd:bg-[#ececd9] even:bg-[#dcdcc6] hover:bg-[#c7c7a6] transition cursor-pointer"
                onClick={() => openModal(user)}
              >
                <td className="p-2 border border-[#878472]">
                  {user.user_name}
                </td>
                <td className="p-2 border border-[#878472]">{user.user_id}</td>
                <td className="p-2 border border-[#878472]">{user.password}</td>
                <td className="p-2 border border-[#878472]">
                  {user.user_type === 0 ? "Normal" : "Visitante"}
                </td>
                <td className="p-2 border border-[#878472]">
                  {user.position_name ?? user.position_id}
                </td>
                <td className="p-2 border border-[#878472]">
                  {user.shift_label ?? user.time_section_id}
                </td>

                {/* COLUNA DE EXCLUIR */}
                <td className="p-2 border border-[#878472] text-center">
                  <Trash2
                    className="text-red-600 hover:text-red-800 cursor-pointer inline-block"
                    size={20}
                    onClick={(e) => {
                      e.stopPropagation(); // evita abrir modal de edição
                      handleDelete(user.user_id);
                    }}
                  />
                </td>
              </tr>
            ))}

            {filtered.length === 0 && (
              <tr>
                <td
                  colSpan="7"
                  className="text-center p-4 text-[#3F3F37] font-semibold"
                >
                  Nenhum usuário encontrado.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
