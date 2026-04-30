import { Routes, Route } from "react-router-dom";

import Login from "./pages/login";
import Register from "./pages/register";
import Products from "./pages/products";
import Navbar from "./components/navbar";
import Footer from "./components/footer";

function App() {
  return (
    <div className="w-full min-h-screen bg-gray-100">
      <Navbar />

      <Routes>
        <Route path="/" element={<Products />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>

      <Footer />
    </div>
  );
}

export default App;