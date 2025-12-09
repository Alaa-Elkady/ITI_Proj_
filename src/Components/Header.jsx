import logo from "../assets/logo.png";
import { Link } from "react-router-dom";
function Header() {
  return (
    <header className="header">
      <img className="logo" src={logo} alt="logo" />
      <ul className="">
        <li>
          <Link to="/">Products</Link>
        </li>
        <li>
          <Link to="/blog">Blog</Link>
        </li>
      </ul>
    </header>
  );
}
export default Header;
