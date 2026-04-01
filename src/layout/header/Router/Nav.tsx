import { Link } from "react-router-dom";
import './Nav.css';

function Navbar() {
  return (
    <>
      <ul className="nav">
        <div className="nav-items">

          <li  ><Link className="nav-link" to="/">Home</Link></li>
          <li ><Link className="nav-link" to="/books">Quản Lý Sách</Link></li>
        </div>
      </ul>
    </>
  );
}

export default Navbar;