function Footer() {

  return (
    <footer className="bg-gray-900 text-white mt-20">

      <div className="max-w-7xl mx-auto px-6 py-10">

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

          <div>

            <h2 className="text-2xl font-bold">

              Tutores Online

            </h2>

            <p className="text-gray-400 mt-4 leading-7">

              Plataforma educativa moderna
              para tutorías virtuales.

            </p>

          </div>

          <div>

            <h2 className="text-xl font-bold">

              Servicios

            </h2>

            <ul className="space-y-3 mt-4 text-gray-400">

              <li>Tutorías Virtuales</li>

              <li>Programación</li>

              <li>Idiomas</li>

            </ul>

          </div>

          <div>

            <h2 className="text-xl font-bold">

              Contacto

            </h2>

            <ul className="space-y-3 mt-4 text-gray-400">

              <li>contacto@tutores.com</li>

              <li>+57 300 000 0000</li>

              <li>Colombia</li>

            </ul>

          </div>

        </div>

        <div className="border-t border-gray-700 mt-10 pt-6 text-center text-gray-500">

          © 2026 Tutores Online - Todos los derechos reservados

        </div>

      </div>

    </footer>
  );
}

export default Footer;