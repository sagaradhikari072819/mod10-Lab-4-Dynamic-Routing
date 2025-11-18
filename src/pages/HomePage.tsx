import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../AuthContext/AurhContext";

function HomePage() {
  const { isAuthenticated, login } = useContext(AuthContext);
  const navigate = useNavigate();

  return (
    <div>
      <h1 className="text-4xl md:text-5xl font-extrabold text-yellow-600 text-center mt-10 drop-shadow-lg tracking-wide m-5">
        Welcome to my Blog!!
      </h1>
      <div className="mb-5">
        <Link
          to="/blog"
          className="px-5 py-2 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700 transition shadow-md"
        >
          Click for blogs{" "}
        </Link>
      </div>

      {!isAuthenticated ? (
        <div>
          <button
            onClick={() => navigate("/login")}
            className="px-5 py-2 rounded-lg bg-gray-400 text-gray-700 font-semibold cursor-not-allowed opacity-70"
          >
            {" "}
            Admin
          </button>
        </div>
      ) : (
        <div>
          <h2 className="font-bold ">Welcome vallied user.</h2>
        </div>
      )}
    </div>
  );
}

export default HomePage;
