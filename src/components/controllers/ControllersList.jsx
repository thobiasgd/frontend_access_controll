import DefaultInput from "../common/DefaultInput";
import { Trash2, Plus } from "lucide-react";
import { useState } from "react";

export default function ControllersList({
  controllers = [],
  reloadControllers,
  openModal,
}) {
  const [search, setSearch] = useState("");

  const filtered = Array.isArray(controllers)
    ? controllers.filter((c) => {
        const t = search.toLowerCase();
        return (
          c.id_controller?.toLowerCase().includes(t) ||
          c.nm_controller?.toLowerCase().includes(t) ||
          c.ip_address?.toLowerCase().includes(t)
        );
      })
    : [];

  async function handleDelete(id) {
    const confirmDelete = window.confirm("Deseja realmente excluir?");
    if (!confirmDelete) return;

    try {
      await fetch(`http://localhost:3001/controllers/${id}`, {
        method: "DELETE",
      });

      if (reloadControllers) reloadControllers();
    } catch (err) {
      console.error("Erro ao excluir controladora:", err);
    }
  }

  return (
    <div className="rounded-4xl bg-[#D6D6B1] h-[750px] w-[1000px] shadow-2xl m-10 p-5">
      <div className="flex justify-between items-center">
        {/* TÍTULO + BOTÃO */}
        <div className="flex items-center gap-4">
          <h1 className="font-bold text-[#3F3F37] text-4xl">Controladoras</h1>

          {/* BOTÃO DE ABRIR MODAL */}
          <button
            onClick={openModal}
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
            <Plus size={20} />
          </button>
        </div>

        <DefaultInput
          placeholder="Pesquisar..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <hr className="mt-6 mb-6 border-[#3F3F37]" />

      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-[#bfbf98]">
            <th className="p-2 border border-[#878472]">ID</th>
            <th className="p-2 border border-[#878472]">Nome</th>
            <th className="p-2 border border-[#878472]">IP</th>
            <th className="p-2 border border-[#878472] text-center">Ações</th>
          </tr>
        </thead>

        <tbody>
          {filtered.map((c) => (
            <tr
              key={c.id_controller}
              className="odd:bg-[#ececd9] even:bg-[#dcdcc6] hover:bg-[#c7c7a6] cursor-pointer transition"
            >
              <td className="p-2 border border-[#878472]">{c.id_controller}</td>
              <td className="p-2 border border-[#878472]">{c.nm_controller}</td>
              <td className="p-2 border border-[#878472]">{c.ip_address}</td>

              <td className="p-2 border border-[#878472] text-center">
                <Trash2
                  className="text-red-600 hover:text-red-800 cursor-pointer inline-block"
                  size={20}
                  onClick={() => handleDelete(c.id_controller)}
                />
              </td>
            </tr>
          ))}

          {filtered.length === 0 && (
            <tr>
              <td
                colSpan="4"
                className="text-center p-4 text-[#3F3F37] font-semibold"
              >
                Nenhuma controladora encontrada.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
