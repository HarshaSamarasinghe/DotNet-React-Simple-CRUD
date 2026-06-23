import { useEffect, useState } from "react";
import api from "../api";
import { useParams, useNavigate } from "react-router-dom";

function EditProduct() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState("");

  useEffect(() => {
    api.get(`products/${id}`).then((res) => {
      setName(res.data.name);
      setDescription(res.data.description);
      setPrice(res.data.price);
      setQuantity(res.data.quantity);
    });
  }, [id]);

  const updateProduct = async () => {
    await api.put(`products/${id}`, {
      id: parseInt(id),
      name,
      description,
      price: parseFloat(price),
      quantity: parseInt(quantity),
    });
    navigate("/");
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Edit Product</h2>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 10,
          maxWidth: 300,
        }}
      >
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Name"
        />
        <input
          type="text"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Description"
        />
        <input
          type="number"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          placeholder="Price"
        />
        <input
          type="number"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
          placeholder="Quantity"
        />
        <button onClick={updateProduct}>Update</button>
      </div>
    </div>
  );
}

export default EditProduct;
