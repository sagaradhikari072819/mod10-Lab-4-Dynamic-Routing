import { Link } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../AuthContext/AurhContext";

function Navbar() {
  const { isAuthenticated, logout } = useContext(AuthContext);

  return (
    <nav className="flex flex-row justify-between">
      <div>
        <Link
          to="/"
          className="px-5 py-2 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700 transition shadow-md"
        >
          Home
        </Link>{" "}
      </div>

      <div>
        {isAuthenticated === false ? (
          <Link
            to="/login"
            className="px-5 py-2 rounded-lg bg-green-600 text-white font-semibold hover:bg-green-700 transition shadow-md border border-green-700"
          >
            {" "}
            LogIn
          </Link>
        ) : (
          <>
            <button
              onClick={() => logout()}
              className="px-5 py-2 rounded-lg bg-red-600 text-white font-semibold hover:bg-red-700 transition shadow-lg"
            >
              Log out
            </button>
            <Link
              to="/admin"
              className="px-6 py-2 rounded-lg bg-purple-700 text-white font-bold hover:bg-purple-800 transition shadow-md tracking-wide m-5"
            >
              Admin Page
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
