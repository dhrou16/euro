import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getProducts, saveProducts } from "../utils/auth";
import "./AdminDashboard.css";

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [products, setProducts] = useState(getProducts());
  const [form, setForm] = useState({
    name: "",
    desc: "",
    price: "",
    image: "/euro.png",
  });

  useEffect(() => {
    const isAdmin = localStorage.getItem("euro_admin");
    if (!isAdmin) navigate("/admin");
  }, [navigate]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleAdd = (e) => {
    e.preventDefault();
    const newProducts = [{ id: Date.now(), ...form }, ...products];
    setProducts(newProducts);
    saveProducts(newProducts);
    setForm({ name: "", desc: "", price: "", image: "/euro.png" });
  };

  const handleDelete = (id) => {
    const newProducts = products.filter((item) => item.id !== id);
    setProducts(newProducts);
    saveProducts(newProducts);
  };

  return (
    <main className="dashboard">
      <section className="dashboard__top">
        <div>
          <p className="dashboard__eyebrow">Admin Panel</p>
          <h1>Manage Products</h1>
          <p>Add, delete, and control the products shown on the site.</p>
        </div>

        <button
          className="logout-btn"
          onClick={() => {
            localStorage.removeItem("euro_admin");
            navigate("/admin");
          }}
        >
          Logout
        </button>
      </section>

      <section className="dashboard__body">
        <form className="product-form" onSubmit={handleAdd}>
          <h2>Add Product</h2>
          <input name="name" placeholder="Product name" value={form.name} onChange={handleChange} />
          <input name="desc" placeholder="Product description" value={form.desc} onChange={handleChange} />
          <input name="price" placeholder="Price" value={form.price} onChange={handleChange} />
          <input name="image" placeholder="Image path" value={form.image} onChange={handleChange} />
          <button type="submit">Add</button>
        </form>

        <div className="products-grid">
          {products.map((item) => (
            <article className="product-card" key={item.id}>
              <div className="product-card__image">
                <img src={item.image} alt={item.name} />
              </div>
              <div className="product-card__body">
                <h3>{item.name}</h3>
                <p>{item.desc}</p>
                <div className="product-card__footer">
                  <span>{item.price}</span>
                  <button onClick={() => handleDelete(item.id)}>Delete</button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}