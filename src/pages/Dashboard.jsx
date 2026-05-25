import DashboardLayout from "../layouts/DashboardLayout";

function Dashboard() {

  return (
    <DashboardLayout>

      <h1 className="text-4xl font-bold mb-10">

        Bienvenido Usuario

      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        <div className="bg-white p-8 rounded-3xl shadow-lg">

          <h2 className="text-2xl font-bold">

            Tutorías

          </h2>

          <p className="text-5xl text-blue-600 mt-5 font-bold">

            12

          </p>

        </div>

        <div className="bg-white p-8 rounded-3xl shadow-lg">

          <h2 className="text-2xl font-bold">

            Horas

          </h2>

          <p className="text-5xl text-green-600 mt-5 font-bold">

            48h

          </p>

        </div>

        <div className="bg-white p-8 rounded-3xl shadow-lg">

          <h2 className="text-2xl font-bold">

            Próxima Clase

          </h2>

          <p className="text-lg text-gray-600 mt-5">

            Matemáticas - 5:00 PM

          </p>

        </div>

      </div>

    </DashboardLayout>
  );
}

export default Dashboard;