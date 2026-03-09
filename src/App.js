import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";

import Home from "./pages/Home";
import ServicesPage from "./pages/ServicesPage";
import ServiceDetail from "./pages/ServiceDetail";

function App() {
  return (
    <Router>
      {/* Ensures page starts at top on every navigation */}
      <ScrollToTop />

      {/* Persistent Navigation */}
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/services/:serviceSlug" element={<ServiceDetail />} />

        {/* 404 Catch-all */}
        <Route path="*" element={
          <div style={{ padding: "100px", textAlign: "center" }}>
            <h1>404 - Page Not Found</h1>
          </div>
        } />
      </Routes>

      <Footer />
    </Router>
  );
}

export default App;