import { Link, useNavigate } from "react-router-dom";

function Header() {

  const navigate =
    useNavigate();

  const isAdmin =
    localStorage.getItem(
      "isAdmin"
    ) === "true";

  const handleLogout = () => {

    localStorage.removeItem(
      "isAdmin"
    );

    alert(
      "Logged Out Successfully"
    );

    navigate("/");
  };

  return (
    <nav className="navbar">

      <h2>FAKE STORE</h2>

      <div className="nav-links">

        <Link to="/">
          Home
        </Link>

        <Link to="/products">
          Products
        </Link>

        <Link to="/posts">Posts   </Link>

        <Link to="/cart">
          Cart
        </Link>

        <Link to="/about">
          About  
        </Link>

        {!isAdmin ? (
          <Link to="/login">
            <button className="login-btn">
              Login
            </button>
          </Link>
        ) : (
          <button
            className="logout-btn"
            onClick={handleLogout}
          >
            Logout
          </button>
        )}

      </div>
    </nav>
  );
}

export default Header;