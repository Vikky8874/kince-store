import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";
import useReveal from "../hooks/useReveal";

const Login = () => {
  const { login, register } = useContext(ShopContext);
  const navigate = useNavigate();
  const formRef = useReveal();

  const [currentState, setCurrentState] = useState("Login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Please fill in all fields");
      return;
    }

    if (currentState === "Register" && !name) {
      setError("Please enter your name");
      return;
    }

    setLoading(true);
    try {
      let result;
      if (currentState === "Login") {
        result = await login(email, password);
      } else {
        result = await register(name, email, password);
      }

      if (result.success) {
        navigate("/");
      } else {
        setError(result.message || "Authentication failed");
      }
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-4">
      <form
        ref={formRef}
        className="apple-scale-in m-auto flex w-full max-w-md flex-col gap-5 rounded-3xl bg-white p-8 shadow-lg shadow-black/5"
        onSubmit={handleSubmit}
      >
        <div className="mb-2 text-center">
          <h2 className="apple-title !text-4xl">{currentState}</h2>
          <p className="mt-3 text-sm text-[#86868b]">
            {currentState === "Login"
              ? "Welcome back! Sign in to continue."
              : "Create your account to start shopping."}
          </p>
        </div>

        {currentState === "Register" && (
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="apple-input"
            placeholder="Name"
            required
          />
        )}

        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="apple-input"
          placeholder="Email"
          required
        />

        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="apple-input"
          placeholder="Password"
          required
        />

        {error && <p className="w-full text-sm text-[#ff3b30]">{error}</p>}

        <div className="flex w-full justify-between text-sm text-[#86868b]">
          <p className="cursor-pointer transition-colors duration-300 hover:text-[#1d1d1f]">
            Forgot your password?
          </p>
          {currentState === "Login" ? (
            <p
              onClick={() => {
                setCurrentState("Register");
                setError("");
              }}
              className="cursor-pointer font-medium text-[#0071e3] transition-colors duration-300 hover:underline"
            >
              Create account
            </p>
          ) : (
            <p
              onClick={() => {
                setCurrentState("Login");
                setError("");
              }}
              className="cursor-pointer font-medium text-[#0071e3] transition-colors duration-300 hover:underline"
            >
              Login here
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={loading}
          className="apple-btn mt-2 w-full !py-3 disabled:opacity-50"
        >
          {loading ? "Please Wait..." : currentState === "Login" ? "Sign In" : "Sign Up"}
        </button>
      </form>
    </div>
  );
};

export default Login
