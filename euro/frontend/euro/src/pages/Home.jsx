export default function Home() {
  return (
    <main className="page">
      <section className="hero">
        <div className="container hero__content animate-up">
          <p className="eyebrow">New fashion identity</p>
          <h1>EURO</h1>
          <p className="hero__text">
            A bold clothing brand built with a clean, premium look while the first collection is being prepared.
          </p>
          <div className="hero__actions">
            <a href="/shop" className="btn btn--dark">Coming Soon</a>
            <a href="/about" className="btn btn--light">About the Brand</a>
          </div>
        </div>
      </section>

      <section className="section" id="story">
        <div className="container grid-2">
          <div className="info-card animate-fade">
            <p className="section__label">Brand story</p>
            <h2>Minimal, strong, and ready for a real launch.</h2>
          </div>
          <div className="info-card animate-fade">
            <p>
              This website is designed to feel like a real fashion store from day one.
              When products are ready, we can connect a real backend, login system, admin panel, and database.
            </p>
          </div>
        </div>
      </section>

      <section className="section section--dark">
        <div className="container">
          <p className="section__label">Coming soon</p>
          <h2>First collection will appear here.</h2>
          <div className="cards">
            <article className="card">
              <h3>New Drop</h3>
              <p>Reserved space for future products and categories.</p>
            </article>
            <article className="card">
              <h3>Notify Me</h3>
              <p>Newsletter or waitlist for launch updates.</p>
            </article>
            <article className="card">
              <h3>Admin Ready</h3>
              <p>Backend and product management can be added later.</p>
            </article>
          </div>
        </div>
      </section>
    </main>
  );
}