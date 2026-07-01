import { useState } from "react";
import DefaultInput from "../common/DefaultInput";
import { Trash2, Plus } from "lucide-react";

export default function ExtrasList({ extras = [], reloadExtras, openModal }) {
  const [search, setSearch] = useState("");

  const filtered = extras.filter((item) => {
    const t = search.toLowerCase();
    return (
      item.user_name?.toLowerCase().includes(t) ||
      item.user_id?.toLowerCase().includes(t) ||
      item.start_date?.toLowerCase().includes(t) ||
      item.end_date?.toLowerCase().includes(t)
    );
  });

  async function handleDelete(id) {
    const confirmDelete = window.confirm(
      "Deseja realmente excluir este registro?"
    );
    if (!confirmDelete) return;

    try {
      const res = await fetch(`http://localhost:3001/extra-hours/${id}`, {
        method: "DELETE",
      });

      if (!res.ok) {
        console.error("Erro ao excluir registro:", await res.text());
        return;
      }

      if (reloadExtras) reloadExtras();
    } catch (err) {
      console.error(err);
    }
  }

  return (
    <div className="rounded-4xl bg-[#D6D6B1] h-[750px] w-[1000px] shadow-2xl m-10 p-5">
      <div className="flex justify-between items-center">
        {/* TÍTULO + BOTÃO */}
        <div className="flex items-center gap-4">
          <h1 className="font-bold text-[#3F3F37] text-4xl">
            Registros de Horas Extras
          </h1>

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
            <Plus size={26} />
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
              <th className="p-2 border border-[#878472]">Usuário</th>
              <th className="p-2 border border-[#878472]">ID</th>
              <th className="p-2 border border-[#878472]">Data Inicial</th>
              <th className="p-2 border border-[#878472]">Data Final</th>
              <th className="p-2 border border-[#878472]">Início</th>
              <th className="p-2 border border-[#878472]">Fim</th>
              <th className="p-2 border border-[#878472] text-center">Ações</th>
            </tr>
          </thead>

          <tbody>
            {filtered.map((item) => (
              <tr
                key={item.id_extra}
                className="odd:bg-[#ececd9] even:bg-[#dcdcc6] hover:bg-[#c7c7a6] cursor-pointer transition"
              >
                <td className="p-2 border border-[#878472]">
                  {item.user_name}
                </td>

                <td className="p-2 border border-[#878472]">{item.user_id}</td>

                <td className="p-2 border border-[#878472]">
                  {item.start_date}
                </td>

                <td className="p-2 border border-[#878472]">{item.end_date}</td>

                <td className="p-2 border border-[#878472]">
                  {item.start_time}
                </td>

                <td className="p-2 border border-[#878472]">{item.end_time}</td>

                <td className="p-2 border border-[#878472] text-center">
                  <Trash2
                    className="text-red-600 hover:text-red-800 cursor-pointer inline-block"
                    size={20}
                    onClick={() => handleDelete(item.id_extra)}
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
                  Nenhum registro encontrado.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
