import { Outlet } from "react-router-dom";
import Header from "./header";
import Footer from "./footer";
import ScrollToTop from "./../scrollToTop";


function Layout() {
  return (
    <div className="min-h-screen flex flex-col bg-lightgreen">
      <ScrollToTop />
      <Header />
      <main className="grow w-full">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}

export default Layout;
