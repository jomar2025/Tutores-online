import DashboardLayout from "../layouts/DashboardLayout";

function Profile() {

  return (
    <DashboardLayout>

      <div className="bg-white rounded-3xl shadow-lg p-10 max-w-3xl mx-auto">

        <div className="w-32 h-32 rounded-full bg-blue-100 mx-auto"></div>

        <h1 className="text-4xl font-bold text-center mt-8">

          Jomar Pérez

        </h1>

        <p className="text-center text-gray-600 mt-3">

          estudiante@email.com

        </p>

        <div className="grid md:grid-cols-2 gap-6 mt-12">

          <div className="bg-gray-100 p-6 rounded-2xl">

            <h2 className="text-xl font-bold">

              Tutorías completadas

            </h2>

            <p className="text-4xl text-blue-600 mt-4 font-bold">

              12

            </p>

          </div>

          <div className="bg-gray-100 p-6 rounded-2xl">

            <h2 className="text-xl font-bold">

              Horas estudiadas

            </h2>

            <p className="text-4xl text-green-600 mt-4 font-bold">

              48h

            </p>

          </div>

        </div>

      </div>

    </DashboardLayout>
  );
}

export default Profile;