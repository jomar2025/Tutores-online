import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function MainLayout({ children }) {

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">

      <Navbar />

      <main className="max-w-7xl mx-auto p-6 flex-1 w-full">

        {children}

      </main>

      <Footer />

    </div>
  );
}

export default MainLayout;