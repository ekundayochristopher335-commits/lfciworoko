import { Link } from "react-router-dom";
import usePageTitle from "../hooks/usePageTitle";

export default function NotFound() {
  usePageTitle("Page Not Found");
  return (
    <section className="not-found">
      <div>
        <span className="eyebrow">404</span>
        <h1>
          Looks like you've wandered <em>off the path.</em>
        </h1>
        <p>The page you're looking for doesn't exist — but you're always welcome here.</p>
        <Link className="button gold" to="/">
          Return Home
        </Link>
      </div>
    </section>
  );
}
