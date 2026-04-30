const Footer = () => {
    return (
        <footer className="bg-black text-white mt-10">
        <div className="w-full px-8 py-4 flex flex-col md:flex-row justify-between items-center text-sm">
            

            <p className="text-gray-400">
            © {new Date().getFullYear()} Toko Netlab. All rights reserved.
            </p>

            <div className="flex gap-4 mt-2 md:mt-0">
            <span className="hover:text-gray-300 cursor-pointer">About</span>
            <span className="hover:text-gray-300 cursor-pointer">Terms</span>
            <span className="hover:text-gray-300 cursor-pointer">Contact</span>
            </div>

        </div>
        </footer>
    );
};

export default Footer;