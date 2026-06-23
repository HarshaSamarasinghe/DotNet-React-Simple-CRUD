import { useEffect, useState } from "react";
import api from "../api";
import { useNavigate } from "react-router-dom";

function ProductList() {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    api.get("products/").then((res) => setProducts(res.data));
  }, []);

  const deleteProduct = async (id) => {
    await api.delete(`products/${id}`);
    setProducts(products.filter((p) => p.id !== id));
  };

  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <h2 style={{ marginBottom: "20px", color: "#333" }}>Products</h2>

      {products.length === 0 ? (
        <p>No products found.</p>
      ) : (
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "20px",
            justifyContent: "flex-start",
          }}
        >
          {products.map((p) => (
            <div
              key={p.id}
              style={{
                border: "1px solid #e0e0e0",
                borderRadius: "8px",
                padding: "20px",
                width: "280px",
                boxShadow: "0 4px 6px rgba(0,0,0,0.05)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                backgroundColor: "#fff",
              }}
            >
              <div>
                <h3 style={{ margin: "0 0 10px 0", color: "#222" }}>
                  {p.name}
                </h3>
                <p
                  style={{
                    color: "#666",
                    fontSize: "14px",
                    minHeight: "40px",
                    margin: "0 0 15px 0",
                  }}
                >
                  {p.description || "No description provided."}
                </p>
              </div>

              <div>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: "15px",
                  }}
                >
                  <span
                    style={{
                      fontSize: "18px",
                      fontWeight: "bold",
                      color: "#2e7d32",
                    }}
                  >
                    ${p.price}
                  </span>
                  <span
                    style={{
                      fontSize: "12px",
                      color: "#777",
                      backgroundColor: "#f5f5f5",
                      padding: "4px 8px",
                      borderRadius: "4px",
                    }}
                  >
                    Qty: {p.quantity}
                  </span>
                </div>

                <div style={{ display: "flex", gap: "10px" }}>
                  <button
                    onClick={() => navigate(`/edit/${p.id}`)}
                    style={{
                      flex: 1,
                      padding: "8px",
                      backgroundColor: "#1976d2",
                      color: "white",
                      border: "none",
                      borderRadius: "4px",
                      cursor: "pointer",
                      fontWeight: "bold",
                    }}
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => deleteProduct(p.id)}
                    style={{
                      flex: 1,
                      padding: "8px",
                      backgroundColor: "#d32f2f",
                      color: "white",
                      border: "none",
                      borderRadius: "4px",
                      cursor: "pointer",
                      fontWeight: "bold",
                    }}
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ProductList;
