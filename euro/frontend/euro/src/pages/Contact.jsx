export default function Contact() {
  return (
    <main className="page">
      <section className="page__hero">
        <div className="container">
          <p className="section__label">Contact</p>
          <h1>Let’s build Euro together.</h1>
          <p className="section__text">
            For brand updates, launch questions, or future product inquiries.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container grid-2">
          <div className="info-card">
            <h3>Email</h3>
            <p>hello@euro.com</p>
          </div>
          <div className="info-card">
            <h3>Instagram</h3>
            <p>@euro.brand</p>
          </div>
        </div>
      </section>
    </main>
  );
}