import { useNavigate } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";

function Login() {

  const navigate = useNavigate();

  const handleLogin = (e) => {

    e.preventDefault();

    localStorage.setItem(
      "usuario",
      "true"
    );

    navigate("/dashboard");
  };

  return (
    <MainLayout>

      <section className="min-h-[80vh] flex items-center justify-center">

        <div className="bg-white p-10 rounded-3xl shadow-2xl w-full max-w-lg">

          <h1 className="text-4xl font-bold text-center mb-10">

            Iniciar Sesión

          </h1>

          <form
            onSubmit={handleLogin}
            className="space-y-5"
          >

            <input
              type="email"
              placeholder="Correo electrónico"
              className="w-full border rounded-2xl p-4"
            />

            <input
              type="password"
              placeholder="Contraseña"
              className="w-full border rounded-2xl p-4"
            />

            <button
              className="w-full bg-blue-600 text-white py-4 rounded-2xl"
            >

              Ingresar

            </button>

          </form>

        </div>

      </section>

    </MainLayout>
  );
}

export default Login;