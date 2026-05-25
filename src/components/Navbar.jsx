import { Link } from "react-router-dom";

import logo from "../assets/logo.png";

function Navbar() {

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">

      <div className="max-w-7xl mx-auto px-6">

        <div className="h-20 flex items-center justify-between">

          <div className="flex items-center gap-3">

            <img
              src={logo}
              alt="logo"
              className="w-12 h-12 object-contain"
            />

            <h1 className="text-2xl font-bold text-blue-600">

              Tutores Online

            </h1>

          </div>

          <nav className="flex items-center gap-6">

            <Link
              to="/"
              className="hover:text-blue-600"
            >
              Inicio
            </Link>

            <Link
              to="/login"
              className="bg-blue-600 text-white px-5 py-2 rounded-xl"
            >

              Login

            </Link>

          </nav>

        </div>

      </div>

    </header>
  );
}

export default Navbar;