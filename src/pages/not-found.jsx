import { Link } from "react-router";

const NotFoundPage = () => {
  return (
    <main className="not-found">
      <span>404</span>
      <h1>Lost in the market?</h1>
      <p>
        Oops! The page you're looking for does not exist
      </p>
      <Link to="/" className="primary-button">
        Back to dashboard
      </Link>
    </main>
  );
};

export default NotFoundPage;
