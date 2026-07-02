import { Link, useRouteError, isRouteErrorResponse } from "react-router-dom";

export default function ErrorPage() {
  const error = useRouteError();

  let title = "Unexpected Error";
  let message = "Something went wrong.";

  if (isRouteErrorResponse(error) && error.status === 404) {
    title = "404";
    message = "Page Not Found";
  }

  return (
    <div className="error-page">
      <h1>{title}</h1>
      <p>{message}</p>
      <Link to="/" className="btn btn--dark">Back Home</Link>
    </div>
  );
}