// Packages
import { Route, Routes, useLocation } from "react-router-dom"
import { useEffect, useState } from "react"
import { ToastContainer } from "react-toastify"

// Home
import Home from "./pages/web/Home"

// Templates
import RomanticElegance from "./pages/templates/wedding/RomanticElegance"
import ModernMinimal from "./pages/templates/wedding/ModernMinimal"
import MidnightRomance from "./pages/templates/wedding/MidnightRomance"
import EditorialLove from "./pages/templates/wedding/EditorialLove"
import EternalBloom from "./pages/templates/wedding/EternalBloom"
import NotFound from "./pages/not-found/NotFound"
import Navbar from "./components/main/Navbar"
import Footer from "./components/main/Footer"
import Templates from "./pages/web/Templates"
import About from "./pages/web/About"
import Contact from "./pages/web/Contact"
import Auth from "./pages/web/Auth"

const App = () => {

  const location = useLocation();
  const [hideLayout, setHideLayout] = useState(false);

  useEffect(() => {
    const path = location.pathname;

    const isHidden =
      path.includes("/template/") ||
      path.includes("/story/") ||
      path.includes("/auth");

    setHideLayout(isHidden);
  }, [location.pathname]);

  return (

    <>

      {!hideLayout && <Navbar />}

      <ToastContainer />
      <Routes>


        {/* Main route */}
        <Route path="/" element={<Home />} />
        <Route path="/templates" element={<Templates />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/auth" element={<Auth />} />

        {/* Template wedding stories */}
        <Route path="/template/romantic-elegance" element={<RomanticElegance />} />
        <Route path="/template/modern-minimal" element={<ModernMinimal />} />
        <Route path="/template/midnight-romance" element={<MidnightRomance />} />
        <Route path="/template/editorial-love" element={<EditorialLove />} />
        <Route path="/template/eternal-bloom" element={<EternalBloom />} />

        {/* 404 Page */}
        <Route path="*" element={<NotFound />} />

      </Routes>

      {!hideLayout && <Footer />}

    </>
  )
}

export default App
