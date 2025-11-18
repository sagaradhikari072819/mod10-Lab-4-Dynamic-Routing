//import context
import { useContext } from "react";
import { AuthContext } from "../AuthContext/AurhContext";

function LoginPage() {
  //read the context (login)
  const { login } = useContext(AuthContext);

  return (
    <main>
      <div className="">
        <form action="">
          <label
            htmlFor=""
            className="block text-xl font-semibold text-black-700 m-5"
          >
            Username
          </label>
          <input
            className="px-10 py-2 rounded-lg border border-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500"
            type="text"
            placeholder="Enter Username"
          />
          <label
            htmlFor=""
            className="block text-xl font-semibold text-black-700 m-5"
          >
            Password
          </label>
          <input
            className="px-10 py-2 rounded-lg border border-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500 m-5"
            type="text"
            placeholder="Password"
          />
        </form>
        <button
          onClick={login}
          className="px-5 py-2 rounded-lg bg-green-600 text-white font-semibold hover:bg-green-700 transition shadow-md border border-green-700"
        >
          Login
        </button>
      </div>
    </main>
  );
}

export default LoginPage;
