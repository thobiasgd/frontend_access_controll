import ButtonHeader from "./ButtonHeader";
import { useNavigate } from "react-router-dom";
import { Pentagon } from "lucide-react";

export default function MainForm() {
  const navigate = useNavigate();

  return (
    <div className="bg-[#d6d6b1] h-[75px] shadow-2xs flex flex-row  pl-10 items-center ">
      <Pentagon size={40} color="#3F3F37" />
      <ButtonHeader onClick={() => navigate("/")} text="Usuários" />
      <div className="w-px h-12 bg-[#3F3F37] opacity-40"></div>
      <ButtonHeader onClick={() => navigate("/extras")} text="Horas Extras" />
      <div className="w-px h-12 bg-[#3F3F37] opacity-40"></div>
      <ButtonHeader
        onClick={() => navigate("/controllers")}
        text="Controladoras"
      />
      <div className="w-px h-12 bg-[#3F3F37] opacity-40"></div>
      <ButtonHeader onClick={() => navigate("/logs")} text="Logs de Acesso" />
      <div className="w-px h-12 bg-[#3F3F37] opacity-40"></div>
      <ButtonHeader
        onClick={() => navigate("/bi")}
        text="Business Inteligence"
      />

      <div className="w-px h-12 bg-[#3F3F37] opacity-40"></div>
    </div>
  );
}
