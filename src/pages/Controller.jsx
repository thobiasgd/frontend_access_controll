import { useEffect, useState } from "react";
import Header from "../components/header/Header";
import ControllersList from "../components/controllers/ControllersList";
import ControllersForm from "../components/controllers/ControllersForm";

function Controller() {
  const [controllers, setControllers] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  function reloadControllers() {
    fetch("http://localhost:3001/controllers")
      .then((res) => res.json())
      .then((data) => setControllers(data))
      .catch((err) => console.error(err));
  }

  useEffect(() => {
    reloadControllers();
  }, []);

  return (
    <div className="flex flex-col">
      <Header />

      <div className="flex">
        <ControllersList
          controllers={controllers}
          openModal={() => setIsModalOpen(true)}
        />
      </div>

      {/* MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
          <div className="bg-[#D6D6B1] rounded-3xl shadow-2xl p-8 w-[550px] max-h-[90vh] overflow-y-auto relative">
            {/* Botão de fechar */}
            <button
              className="absolute top-4 right-4 text-[#3F3F37] text-3xl font-bold hover:text-black"
              onClick={() => setIsModalOpen(false)}
            >
              x
            </button>

            <ControllersForm
              reloadcontrollers={() => {
                reloadControllers();
                setIsModalOpen(false);
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default Controller;
