import { useState } from "react";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import "./App.css";

function App() {
  const [login, setLogin] = useState(true);

  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  if (token && role) {
    return <Dashboard role={role} />;
  }

  return (
    <div className="container">
      <div className="card">

        <div className="tabs">

          <div
            className={`tab ${login ? "active" : ""}`}
            onClick={() => setLogin(true)}
          >
            Login
          </div>

          <div
            className={`tab ${!login ? "active" : ""}`}
            onClick={() => setLogin(false)}
          >
            Sign Up
          </div>

        </div>

        {login ? <Login /> : <Signup />}

      </div>
    </div>
  );
}

export default App;