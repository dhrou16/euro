export default function Shop() {
  return (
    <main className="page">
      <section className="page__hero">
        <div className="container">
          <p className="section__label">Shop</p>
          <h1>First collection coming soon.</h1>
          <p className="section__text">
            This page is ready for products, categories, and filters when the brand launches.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="shop-empty">
            <h3>No products yet</h3>
            <p>We’ll connect this page to the admin dashboard later.</p>
          </div>
        </div>
      </section>
    </main>
  );
}