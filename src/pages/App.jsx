import { useEffect, useState } from "react";
import Header from "../components/header/Header";
import UsersList from "../components/users/UsersList";
import MainForm from "../components/users/MainForm";
import EditUserForm from "../components/users/EditUserForm";

export default function App() {
  const [users, setUsers] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);

  function reloadUsers() {
    fetch("http://localhost:3001/users")
      .then((res) => res.json())
      .then((data) => setUsers(data))
      .catch((err) => console.error(err));
  }

  useEffect(() => {
    reloadUsers();
  }, []);

  return (
    <div className="flex flex-col">
      <Header />

      {/* LISTA */}
      <UsersList
        users={users}
        reloadUsers={reloadUsers}
        openModal={(user) => {
          if (user) {
            setEditingUser(user);
            setIsEditModalOpen(true);
          } else {
            setIsModalOpen(true); // modal de criar
          }
        }}
      />

      {/* MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
          <div className="bg-[#D6D6B1] rounded-3xl shadow-2xl p-8 w-[820px] max-h-[90vh] overflow-y-auto relative">
            {/* Botão de fechar */}
            <button
              className="absolute top-4 right-4 text-[#3F3F37] text-3xl font-bold hover:text-black"
              onClick={() => setIsModalOpen(false)}
            >
              x
            </button>

            <MainForm
              reloadUsers={() => {
                reloadUsers();
                setIsModalOpen(false); // fecha modal ao cadastrar
              }}
            />
          </div>
        </div>
      )}

      {isEditModalOpen && editingUser && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
          <div className="bg-[#D6D6B1] rounded-3xl shadow-2xl p-8 w-[820px] max-h-[90vh] overflow-y-auto relative">
            <button
              className="absolute top-4 right-4 text-[#3F3F37] text-3xl font-bold hover:text-black"
              onClick={() => setIsEditModalOpen(false)}
            >
              x
            </button>

            <EditUserForm
              userData={editingUser}
              reloadUsers={reloadUsers}
              closeModal={() => setIsEditModalOpen(false)}
            />
          </div>
        </div>
      )}
    </div>
  );
}
