import { useContext, useEffect } from "react";
import { AuthContext } from "../AuthContext/AurhContext";
import { Link, useNavigate } from "react-router-dom";

function AdminPage() {
  const { isAuthenticated } = useContext(AuthContext);

  const navigate = useNavigate(); //this is a hook

  useEffect(() => {
    if (isAuthenticated === false) {
      navigate("/login");
    }
  }, [isAuthenticated, navigate]);

  return (
    <main>
      <h1 className="text-4xl md:text-5xl font-extrabold text-green-600 text-center mt-10 drop-shadow-lg tracking-wide">Welcome to the Admin Page. </h1>
      <div className="mb-5 mt-15"></div>
    </main>
  );
}

export default AdminPage;
