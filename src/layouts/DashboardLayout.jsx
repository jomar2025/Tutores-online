import UserNavbar from "../components/UserNavbar";

function DashboardLayout({ children }) {

  return (
    <div className="min-h-screen bg-gray-100">

      <UserNavbar />

      <main className="max-w-7xl mx-auto p-6">

        {children}

      </main>

    </div>
  );
}

export default DashboardLayout;