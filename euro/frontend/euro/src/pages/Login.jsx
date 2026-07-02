export default function Login() {
  return (
    <main className="page">
      <section className="page__hero">
        <div className="container narrow">
          <p className="section__label">Login</p>
          <h1>Admin access coming soon.</h1>
          <form className="form cardish">
            <input type="email" placeholder="Email" />
            <input type="password" placeholder="Password" />
            <button type="button" className="btn btn--dark">Sign in</button>
          </form>
        </div>
      </section>
    </main>
  );
}