import DashboardLayout from "../layouts/DashboardLayout";

function Tutors() {

  const tutors = [
    {
      id: 1,
      name: "Carlos Gómez",
      area: "Matemáticas",
      price: "$20/h"
    },
    {
      id: 2,
      name: "Ana Pérez",
      area: "Programación",
      price: "$25/h"
    },
    {
      id: 3,
      name: "Luis Torres",
      area: "Inglés",
      price: "$18/h"
    },
  ];

  return (
    <DashboardLayout>

      <h1 className="text-4xl font-bold mb-10">

        Tutores Disponibles

      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

        {tutors.map((tutor) => (

          <div
            key={tutor.id}
            className="bg-white p-8 rounded-3xl shadow-lg"
          >

            <div className="w-24 h-24 rounded-full bg-blue-100 mx-auto mb-6"></div>

            <h2 className="text-2xl font-bold text-center">

              {tutor.name}

            </h2>

            <p className="text-blue-600 text-center mt-3">

              {tutor.area}

            </p>

            <p className="text-center text-gray-600 mt-3">

              {tutor.price}

            </p>

            <button
              className="w-full bg-blue-600 text-white py-3 rounded-2xl mt-6"
            >

              Reservar

            </button>

          </div>

        ))}

      </div>

    </DashboardLayout>
  );
}

export default Tutors;