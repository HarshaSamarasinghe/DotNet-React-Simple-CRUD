import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div style={{ padding: 10, background: "#eee" }}>
      <Link to="/">Products</Link> | <Link to="/add">Add Product</Link>
    </div>
  );
}

export default Navbar;
