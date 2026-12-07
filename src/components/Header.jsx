import { Link, NavLink } from "react-router-dom";
function Header({ favoriteCount }) {
  return <header className="header">
    <Link to="/" className="logo">Travel<span>World</span></Link>
    <nav>
      <NavLink to="/">Home</NavLink>
      <NavLink to="/destinations">Destinations</NavLink>
      <NavLink to="/packages">Packages</NavLink>
      <NavLink to="/favorites">Favorites ({favoriteCount})</NavLink>
      <NavLink to="/about">About</NavLink>
      <NavLink to="/contact">Contact</NavLink>
    </nav>
  </header>;
}
export default Header;