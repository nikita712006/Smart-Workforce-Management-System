import { useState } from "react";
import axios from "axios";
import ForgotPassword from "./ForgotPassword";
import { toast } from "react-toastify";
function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showForgot, setShowForgot] = useState(false);

  if (showForgot) {
  return (
    <ForgotPassword
      onBack={() => setShowForgot(false)}
    />
  );
}

  const handleLogin = async () => {
  try {
    const response = await axios.post(
      "http://localhost:5000/api/auth/login",
      {
        email,
        password,
      }
    );

    console.log("LOGIN RESPONSE:", response.data);

    localStorage.setItem(
      "token",
      String(response.data.token)
    );

    localStorage.setItem(
      "role",
      String(response.data.role)
    );

    localStorage.setItem(
      "name",
      String(response.data.name)
    );

    localStorage.setItem(
      "userId",
      String(response.data.userId)
    );

    console.log(
      "Stored userId:",
      localStorage.getItem("userId")
    );

    toast.success(response.data.message);

    window.location.reload();

  } catch (error: any) {
    console.error("LOGIN ERROR:", error);

    toast.error(
      error.response?.data?.message ||
      error.message ||
      "Login Failed"
    );
  }
};

  return (
    <>
      <div className="input-group">
        <label>Email ID</label>

        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
        />
      </div>

      <div className="input-group">
        <label>Password</label>

        <input
          type="password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
        />
      </div>

      <button
        className="login-btn"
        onClick={handleLogin}
      >
        Login
      </button>

      <p
        className="forgot-password"
        onClick={() => setShowForgot(true)}
      >
        Forgot Password?
      </p>

      <div className="divider">OR</div>

      <button className="secondary-btn">
        Create New Account
      </button>
    </>
  );
}

export default Login;