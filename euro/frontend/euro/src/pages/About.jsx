export default function About() {
  return (
    <main className="page">
      <section className="page__hero">
        <div className="container">
          <p className="section__label">About Euro</p>
          <h1>Built for modern streetwear.</h1>
          <p className="section__text">
            Euro is a fashion brand focused on a bold, minimal, premium identity.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container grid-2">
          <div className="info-card">
            <h3>Our vision</h3>
            <p>Clean design, strong identity, and a future-ready store system.</p>
          </div>
          <div className="info-card">
            <h3>What’s next</h3>
            <p>Products, backend, admin panel, authentication, and database.</p>
          </div>
        </div>
      </section>
    </main>
  );
}