import { useState }     from "react";
import { useNavigate } from "react-router";
import api from "../api/axios";

export default function Login() {
    const [form, setForm] = useState({
        email: "",
        password:"",

    })

    const [msg, setMsg] = useState("");

    const navigate = useNavigate();

   const handleChange = (e) => {
     setForm({
       ...form,
       [e.target.name]: e.target.value,
     });
   };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const res = await api.post("/auth/login", form);
           
            //Save token to localStorage
            localStorage.setItem("token",res.data.token);
            localStorage.setItem("userId",res.data.user.id);
            setMsg("Login successful");
            //Redirect to home page
            setTimeout(() => {
                navigate("/");
            }, 1000);

        }catch (error){
            setMsg(error.response?.data?.message || "An error occurred");
        }
    }

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-100 px-4">
            <div className="bg-white rounded-lg p-8 shadow-md w-full max-w-sm">
                <h2 className="text-2xl font-bold mb-6 text-center">Login</h2>
                {msg && (
                    <div className="mb-4 text-sm text-center text-red-600 font-medium">{msg}</div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                    <input
                      name="email"
                      type="email"
                      placeholder="Email"
                      value={form.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <input
                      name="password"
                      type="password"
                      placeholder="Password"
                      value={form.password}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <button
                      type="submit"
                      className="w-full bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      Login
                    </button>
                </form>
            </div>
        </div>
    )
}