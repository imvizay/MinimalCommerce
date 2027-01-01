import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, AlertCircle } from "lucide-react";
import "./notfound.css";

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <section className="notFound">
      <div className="notFound__content">
        <div className="notFound__icon">
          <AlertCircle size={32} />
        </div>

        <span className="notFound__code">404 ERROR</span>

        <h1>Path not defined.</h1>

        <p>
          The page you're trying to access doesn't exist or may
          have been moved.
        </p>

        <div className="notFound__actions">
          <button onClick={() => navigate(-1)}>
            <ArrowLeft size={17} />
            Go Back
          </button>

          <Link to="/">Back to Home</Link>
        </div>
      </div>
    </section>
  );
};

export default NotFound;