import { Link } from "react-router-dom";

const Navbar = () => {
    return (
        <nav className="bg-black text-white shadow-md">
        <div className="w-full px-7 py-1 flex justify-between items-center">
            
            <h1 className="text-lg md:text-3xl font-semibold tracking-wide">
            Toko Netlab
            </h1>

            <div className="flex gap-6 text-sm md:text-base">
            <Link to="/" className="hover:text-gray-300 transition">
                Products
            </Link>
            <Link to="/" className="hover:text-gray-300 transition">
                Today's Offer
            </Link>
            <Link to="/login" className="hover:text-gray-300 transition">
                Login
            </Link>
            <Link to="/register" className="hover:text-gray-300 transition">
                Register
            </Link>
            </div>

        </div>
        </nav>
    );
};

export default Navbar;