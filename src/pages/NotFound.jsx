import { Link } from "react-router-dom";
function NotFound() {
  return <section className="section page-section not-found">
    <span className="error-code">404</span><h1>Page Not Found</h1>
    <p className="section-subtitle">Sorry, the page you are looking for does not exist.</p>
    <Link to="/" className="primary-btn">Go to Home</Link>
  </section>;
}
export default NotFound;