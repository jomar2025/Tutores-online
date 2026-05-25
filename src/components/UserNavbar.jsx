import { Link, useNavigate } from "react-router-dom";

function UserNavbar() {

  const navigate = useNavigate();

  const logout = () => {

    localStorage.removeItem("usuario");

    navigate("/");
  };

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">

      <div className="max-w-7xl mx-auto px-6">

        <div className="h-20 flex items-center justify-between">

          <h1 className="text-2xl font-bold text-blue-600">

            Panel Usuario

          </h1>

          <nav className="flex gap-6 items-center flex-wrap">

            <Link to="/dashboard">
              Dashboard
            </Link>

            <Link to="/tutors">
              Tutores
            </Link>

            <Link to="/history">
              Historial
            </Link>

            <Link to="/profile">
              Perfil
            </Link>

            <button
              onClick={logout}
              className="bg-red-500 text-white px-5 py-2 rounded-xl"
            >

              Salir

            </button>

          </nav>

        </div>

      </div>

    </header>
  );
}

export default UserNavbar;