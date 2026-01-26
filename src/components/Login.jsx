import { useNavigate } from "react-router-dom";
import { useState } from "react";

function Login() {
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (userName === "admin" && password === "admin") {
      setSuccess("login successful");
      console.log(userName, password);
      setPassword("");
      setUserName("");
      setError("");
      navigate("/");
    } else {
      setError("Invalid username or password");
    }
  };

  return (
    <div className="h-screen flex justify-center items-center">
      <div className="w-100">
        {/* alert  */}
        <div className="absolute text-center top-2 text-red-600 w-100 rounded-lg p-5">
          {error}
        </div>

        {/* logo  */}
        <div className="">
          <div className="flex items-center text-2xl font-bold text-emerald-600 w-30">
            <img src="../../funsho-2.png" alt="Funsho" /> Funsho
          </div>
        </div>

        {/* form  */}
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="username"
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
            className="hover:outline-emerald-600 focus:outline-emerald-600 block outline outline-gray-300 w-full p-2 rounded-lg mb-5"
          />
          <input
            type="text"
            placeholder="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="hover:outline-emerald-600 focus:outline-emerald-600 block outline outline-gray-300 w-full p-2 rounded-lg mb-5"
          />
          <button
            type="submit"
            className="cursor-pointer block bg-emerald-600 hover:bg-emerald-400 text-white font-bold w-full p-2 rounded-lg mb-5"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;
