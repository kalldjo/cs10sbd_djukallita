import { useState } from "react";
import axios from "axios";

const Register = () => {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleRegister = async (e) => {
        e.preventDefault();

        try {
        const res = await axios.post("http://localhost:3000/user/register", {
            name,
            email,
            password,
        });

        alert("Register berhasil!");
        console.log(res.data);
        } catch (err) {
        alert("Register gagal");
        console.error(err);
        }
    };

    return (
        <div className="w-full min-h-screen flex justify-center items-center bg-gray-100">
        <form
            onSubmit={handleRegister}
            className="bg-white p-8 md:p-10 rounded-xl shadow-md w-[350px] md:w-[400px]"
        >
            <h2 className="text-4xl font-bold mb-8 text-center text-black tracking-wide">
            Register
            </h2>

            <input
            type="text"
            placeholder="Name"
            className="w-full px-4 py-3 mb-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
            value={name}
            onChange={(e) => setName(e.target.value)}
            />

            <input
            type="email"
            placeholder="Email"
            className="w-full px-4 py-3 mb-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            />

            <input
            type="password"
            placeholder="Password"
            className="w-full px-4 py-3 mb-6 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            />

            <button
            type="submit"
            className="w-full bg-black text-white py-3 rounded-lg font-medium hover:bg-gray-800 transition"
            >
            Register
            </button>
        </form>
        </div>
    );
};

export default Register;