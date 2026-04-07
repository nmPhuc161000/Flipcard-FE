import Header from "../components/Header";
import Footer from "../components/Footer";

function MainLayout({ children }) {
  return (
    <div className="min-h-screen flex flex-col bg-gray-900 text-white">
      <Header />

      <main className="flex-1 flex items-center justify-center">
        {children}
      </main>

      <Footer />
    </div>
  );
}

export default MainLayout;
