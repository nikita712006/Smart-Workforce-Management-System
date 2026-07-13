import { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("DEVELOPER");

  const handleSignup = async () => {
    if (!name.trim()) {
      toast.error("Please enter your name");
      return;
    }

    if (!email.trim()) {
      toast.error("Please enter your email");
      return;
    }

    const emailRegex =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      toast.error("Please enter a valid email address");
      return;
    }

    if (!password.trim()) {
      toast.error("Please enter your password");
      return;
    }

    const passwordRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;

    if (!passwordRegex.test(password)) {
      toast.error(
        "Password must contain:\n" +
          "- 1 Uppercase Letter\n" +
          "- 1 Lowercase Letter\n" +
          "- 1 Number\n" +
          "- 1 Special Character\n" +
          "- Minimum 8 Characters"
      );
      return;
    }

    try {
      // SIGNUP
      await axios.post(
        "http://localhost:5000/api/auth/signup",
        {
          name,
          email,
          password,
          role,
        }
      );

      // AUTO LOGIN
      const loginResponse = await axios.post(
        "http://localhost:5000/api/auth/login",
        {
          email,
          password,
        }
      );

      localStorage.setItem(
        "token",
        loginResponse.data.token
      );

      localStorage.setItem(
        "role",
        loginResponse.data.role
      );

      localStorage.setItem(
        "name",
        loginResponse.data.name
      );

      localStorage.setItem(
        "userId",
        loginResponse.data.userId
      );

      alert("Account created successfully!");

      window.location.reload();

    } catch (error: any) {
      console.error(error);

      alert(
        error.response?.data?.message ||
          "Signup Failed"
      );
    }
  };

  return (
    <>
      <div className="input-group">
        <label>Name</label>

        <input
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(e) =>
            setName(e.target.value)
          }
        />
      </div>

      <div className="input-group">
        <label>Email</label>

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
          placeholder="Enter password"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
        />
      </div>

      <div className="input-group">
        <label>Role</label>

        <select
          value={role}
          onChange={(e) =>
            setRole(e.target.value)
          }
        >
          <option value="SUPER_USER">
            Super User
          </option>

          <option value="MANAGER">
            Manager
          </option>

          <option value="DEVELOPER">
            Developer
          </option>
        </select>
      </div>

      <button
        type="button"
        className="login-btn"
        onClick={handleSignup}
      >
        Sign Up
      </button>
    </>
  );
}

export default Signup;