import DashboardLayout from "../layouts/DashboardLayout";

function History() {

  return (
    <DashboardLayout>

      <h1 className="text-4xl font-bold mb-10">

        Historial de Tutorías

      </h1>

      <div className="space-y-6">

        <div className="bg-white p-6 rounded-3xl shadow-lg">

          <h2 className="text-2xl font-bold">

            Matemáticas

          </h2>

          <p className="text-gray-600 mt-3">

            Tutor: Carlos Gómez

          </p>

          <p className="text-gray-600 mt-2">

            Fecha: 20/05/2026

          </p>

        </div>

        <div className="bg-white p-6 rounded-3xl shadow-lg">

          <h2 className="text-2xl font-bold">

            Programación Web

          </h2>

          <p className="text-gray-600 mt-3">

            Tutor: Ana Pérez

          </p>

          <p className="text-gray-600 mt-2">

            Fecha: 18/05/2026

          </p>

        </div>

      </div>

    </DashboardLayout>
  );
}

export default History;