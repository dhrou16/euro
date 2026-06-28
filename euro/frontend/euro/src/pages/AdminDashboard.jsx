import { useState } from "react";
import "./AdminDashboard.css";

export default function AdminDashboard() {
  const [products, setProducts] = useState([
    { id: 1, name: "", desc: "", price: "", image: "/euro.png" },
  ]);

  const [form, setForm] = useState({
    name: "",
    desc: "",
    price: "",
    image: "/euro.png",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleAdd = (e) => {
    e.preventDefault();
    setProducts([
      ...products,
      { id: Date.now(), ...form },
    ]);
    setForm({ name: "", desc: "", price: "", image: "/euro.png" });
  };

  const handleDelete = (id) => {
    setProducts(products.filter((p) => p.id !== id));
  };

  return (
    <main className="admin-page">
      <section className="admin-hero">
        <div>
          <p className="admin-hero__eyebrow">Admin Control Panel</p>
          <h1 className="admin-hero__title">Manage Products</h1>
          <p className="admin-hero__text">
            Add product name, description, price, and image. The product cards below can stay empty or be filled later.
          </p>
        </div>
      </section>

      <section className="admin-layout">
        <form className="admin-form" onSubmit={handleAdd}>
          <h2>Add Product</h2>

          <input name="name" placeholder="Product name" value={form.name} onChange={handleChange} />
          <input name="desc" placeholder="Product description" value={form.desc} onChange={handleChange} />
          <input name="price" placeholder="Price" value={form.price} onChange={handleChange} />
          <input name="image" placeholder="Image path in public" value={form.image} onChange={handleChange} />

          <button type="submit">Add Product</button>
        </form>

        <div className="admin-products">
          {products.map((product) => (
            <article className="admin-card" key={product.id}>
              <div className="admin-card__image">
                <img src={product.image} alt={product.name || "Product"} />
              </div>

              <div className="admin-card__body">
                <h3>{product.name || "Empty Product"}</h3>
                <p>{product.desc || "Description will appear here."}</p>

                <div className="admin-card__footer">
                  <span>{product.price || "—"}</span>
                  <button onClick={() => handleDelete(product.id)}>Delete</button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}