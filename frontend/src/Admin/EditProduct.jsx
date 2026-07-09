import { useEffect, useState} from "react";
import api from "../api/axios";
import { useParams, useNavigate } from "react-router";

export default function EditProduct() {

    const {id} = useParams();
    const navigate = useNavigate();
    const [form, setForm] = useState({
        title: "",
        description: "",
        price: "",
        category: "",
        image: "",
        stock: "",
    })

    const allowedFields = ["title", "description", "price", "category", "image", "stock"];

    const loadProduct = async () => {
      try {
        const res = await api.get("/products");
        const product = res.data.find((p) => p._id === id);

        if (product) {
          setForm({
            title: product.title || "",
            description: product.description || "",
            price: product.price || "",
            category: product.category || "",
            image: product.image || "",
            // This safely checks for both lowercase and uppercase variations!
            stock:
              product.stock !== undefined ? product.stock : product.Stock || "",
          });
        }
      } catch (error) {
        console.error("Error loading product:", error);
      }
    };

    useEffect(() => {
        loadProduct();
    }, []);

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    }

    const handleSubmit = async (e) => {
      e.preventDefault();
      await api.put(`/products/update/${id}`, form); //  Right
      alert("Product updated successfully");
      navigate("/admin/products");
    }
     return (
        <div className="max-w-lg mx-auto mt-10 bg-white p-6 shadow rounded">
            <h2 className="text-2xl font-bold mb-6">Edit Product</h2>
            <form onSubmit= {handleSubmit} className="space-y-3">
                {
                    allowedFields.map((key) => (
                        allowedFields.includes(key) && 
                        <input
                            key={key}
                            name={key}
                            value={form[key] || ""}
                            onChange={handleChange}
                            placeholder={key}
                            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    )
                    )
                }
                <button type="submit" className="w-full bg-green-500 text-white py-2 rounded-md hover:bg-green-600 transition duration-200">Update Product</button>
            </form>
        </div>
     )
}