import { useState } from "react";
import api from "../api";
import { useNavigate } from "react-router-dom";

function AddProduct() {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState("");

  const navigate = useNavigate();

  const addProduct = async () => {
    await api.post("/products", {
      name,
      description,
      price: parseFloat(price),
      quantity: parseInt(quantity),
    });

    navigate("/");
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Add Product</h2>

      <input placeholder="Name" onChange={(e) => setName(e.target.value)} />
      <input
        placeholder="Description"
        onChange={(e) => setDescription(e.target.value)}
      />
      <input placeholder="Price" onChange={(e) => setPrice(e.target.value)} />
      <input
        placeholder="Quantity"
        onChange={(e) => setQuantity(e.target.value)}
      />

      <button onClick={addProduct}>Save</button>
    </div>
  );
}

export default AddProduct;
