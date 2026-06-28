import "./Home.css";

const products = [
  { id: 1, name: "Product Name", desc: "Short description here", price: "$00", image: "/euro.png" },
  { id: 2, name: "Product Name", desc: "Short description here", price: "$00", image: "/euro.png" },
  { id: 3, name: "Product Name", desc: "Short description here", price: "$00", image: "/euro.png" },
  { id: 4, name: "Product Name", desc: "Short description here", price: "$00", image: "/euro.png" },
];

export default function Home() {
  return (
    <main className="home-page">
      <section className="hero">
        <div className="hero__content">
          <p className="hero__eyebrow">Luxury Beauty Brand</p>
          <h1 className="hero__title">Euro Cosmetics</h1>
          <p className="hero__text">
            Premium products, elegant packaging, and a modern shopping experience.
          </p>
          <div className="hero__actions">
            <a href="#products" className="hero__btn hero__btn--primary">Shop Now</a>
            <a href="/admin" className="hero__btn hero__btn--secondary">Admin Login</a>
          </div>
        </div>
      </section>

      <section className="products" id="products">
        <div className="section-heading">
          <p>Featured Products</p>
          <h2>Ready Product Slots</h2>
        </div>

        <div className="products__grid">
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
                  <button>Buy</button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}