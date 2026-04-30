import { useEffect, useState } from "react";
import API from "../services/api";

const Products = () => {
    const [products, setProducts] = useState([]);

    useEffect(() => {
    API.get("/items")
        .then((res) => {
        console.log("DATA:", res.data);
        setProducts(res.data.payload); 
        })
        .catch((err) => {
        console.log(err);
        alert("Gagal ambil data");
        });
    }, []);

    return (
        <div className="max-w-6xl mx-auto px-6 py-10">
        <h2 className="text-3xl font-bold mb-2">Daftar Barang</h2>
        <div className="h-[2px] bg-gray-300 mb-8"></div>

        <div className="grid md:grid-cols-3 gap-6">
            {products.map((item) => (
            <div key={item.id} className="bg-white shadow rounded p-4">
                <img
                src={item.image || "https://picsum.photos/300"}
                className="w-full h-40 object-cover mb-3"
                />

                <h3 className="font-bold">{item.name}</h3>
                <p className="text-gray-600">Rp {item.price}</p>
            </div>
            ))}
        </div>
        </div>
    );
};

export default Products;