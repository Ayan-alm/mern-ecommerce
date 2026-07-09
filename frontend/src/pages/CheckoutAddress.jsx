import { useState } from "react";
import { useNavigate } from "react-router";
import api from "../api/axios";

export default function CheckoutAddress() {
  const userId = localStorage.getItem("userId");
  const navigate = useNavigate();
  const [form, setForm] = useState({
    fullName: "",
    addressLine: "",
    city: "",
    state: "",
    pincode: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const saveAddress = async () => {
    await api.post("/address/add", {
      userId,
      ...form,
    });
    navigate("/checkout");
  };

  return (
    <div className="max-w-xl mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4">Shipping Address</h2>
      {Object.keys(form).map((key) => (
        <input
          type="text"
          name={key}
          placeholder={key}
          value={form[key]}
          onChange={handleChange}
          className="w-full p-2 mb-4 border rounded"
        />
      ))}
      <button
        onClick={saveAddress}
        className="w-full bg-blue-500 text-white p-2 rounded"
      >
        Save Address
      </button>
    </div>
  );
}
