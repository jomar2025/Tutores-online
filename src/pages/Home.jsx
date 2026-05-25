import MainLayout from "../layouts/MainLayout";

import logo from "../assets/logo.png";

function Home() {

  return (
    <MainLayout>

      <section className="min-h-[90vh] flex items-center">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center w-full">

          {/* TEXTO */}

          <div>

            <span className="bg-blue-100 text-blue-700 px-5 py-2 rounded-full font-semibold">

              Plataforma Académica Moderna

            </span>

            <h1 className="text-5xl lg:text-7xl font-bold leading-tight mt-8 text-gray-900">

              Aprende con los mejores tutores online

            </h1>

            <p className="text-gray-600 text-xl mt-8 leading-9">

              Reserva tutorías virtuales de matemáticas,
              programación, inglés y muchas más áreas
              académicas desde cualquier lugar.

            </p>

            <div className="flex flex-wrap gap-5 mt-10">

              <a
                href="/login"
                className="bg-blue-600 hover:bg-blue-700 transition text-white px-8 py-4 rounded-2xl font-semibold text-lg"
              >

                Iniciar Sesión

              </a>

              <a
                href="#servicios"
                className="bg-gray-900 hover:bg-black transition text-white px-8 py-4 rounded-2xl font-semibold text-lg"
              >

                Ver Servicios

              </a>

            </div>

          </div>

          {/* LOGO */}

          <div className="flex justify-center">

            <div className="bg-white p-10 rounded-[40px] shadow-2xl">

              <img
                src={logo}
                alt="logo"
                className="w-full max-w-lg object-contain"
              />

            </div>

          </div>

        </div>

      </section>

      {/* SERVICIOS */}

      <section
        id="servicios"
        className="py-20"
      >

        <div className="text-center mb-16">

          <h2 className="text-5xl font-bold text-gray-900">

            Nuestros Servicios

          </h2>

          <p className="text-gray-600 text-xl mt-5">

            Todo lo que necesitas para aprender online

          </p>

        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">

          <div className="bg-white p-10 rounded-[30px] shadow-lg hover:-translate-y-2 transition">

            <div className="text-5xl">

              📚

            </div>

            <h3 className="text-3xl font-bold mt-6">

              Tutorías Virtuales

            </h3>

            <p className="text-gray-600 mt-5 leading-8 text-lg">

              Clases online en vivo
              con profesores certificados.

            </p>

          </div>

          <div className="bg-white p-10 rounded-[30px] shadow-lg hover:-translate-y-2 transition">

            <div className="text-5xl">

              💻

            </div>

            <h3 className="text-3xl font-bold mt-6">

              Programación

            </h3>

            <p className="text-gray-600 mt-5 leading-8 text-lg">

              Aprende desarrollo web,
              Java, Python y más.

            </p>

          </div>

          <div className="bg-white p-10 rounded-[30px] shadow-lg hover:-translate-y-2 transition">

            <div className="text-5xl">

              🌎

            </div>

            <h3 className="text-3xl font-bold mt-6">

              Idiomas

            </h3>

            <p className="text-gray-600 mt-5 leading-8 text-lg">

              Mejora tu inglés y otros idiomas
              con clases dinámicas.

            </p>

          </div>

        </div>

      </section>

      {/* ESTADÍSTICAS */}

      <section className="py-20">

        <div className="bg-blue-600 rounded-[40px] p-10 lg:p-20 text-white">

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-center">

            <div>

              <h2 className="text-6xl font-bold">

                +120

              </h2>

              <p className="text-2xl mt-4">

                Tutores

              </p>

            </div>

            <div>

              <h2 className="text-6xl font-bold">

                +800

              </h2>

              <p className="text-2xl mt-4">

                Estudiantes

              </p>

            </div>

            <div>

              <h2 className="text-6xl font-bold">

                +1500

              </h2>

              <p className="text-2xl mt-4">

                Tutorías

              </p>

            </div>

          </div>

        </div>

      </section>

    </MainLayout>
  );
}

export default Home;