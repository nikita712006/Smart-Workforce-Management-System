import { useState } from "react";
import {
  FaUsers,
  FaTasks,
  FaClipboardList,
  FaChartBar,
  FaCog,
  FaBug,
  FaFileAlt,
  FaProjectDiagram,
  FaClock,
} from "react-icons/fa";

import UserList from "./UserList";
import TimesheetManagement from "./TimesheetManagement";
import ManagerTimesheets from "./ManagerTimesheets";
import Sidebar from "../components/Sidebar";
import AssignManager from "./AssignManager";
type Props = {
  role: string;
};

function Dashboard({ role }: Props) {
  const name = localStorage.getItem("name");

  const [activePage, setActivePage] =
    useState("dashboard");
    const [sidebarOpen, setSidebarOpen] =
  useState(false);

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("name");
    localStorage.removeItem("userId");

    window.location.reload();
  };

  return (
  <div className="dashboard-layout">

    <Sidebar
  role={role}
  activePage={activePage}
  setActivePage={setActivePage}
  logout={logout}
  sidebarOpen={sidebarOpen}
/>
    <div className="main-content">

      {/* Navbar */}

      <div className="navbar">
        <button
  className="menu-toggle"
  onClick={() =>
    setSidebarOpen(!sidebarOpen)
  }
>
  ☰
</button>
        <h2>Role Based Access System</h2>

        <button
          className="logout-btn"
          onClick={logout}
        >
          Logout
        </button>
      </div>

      {/* Welcome */}

      <div className="welcome-card">
        <h1>Welcome, {name}</h1>

        <h2>
          {role.replace("_", " ")}
        </h2>

        <p>
          Role Based Access Dashboard
        </p>
      </div>

      {/* Cards */}

      <div className="cards-container">

        {/* SUPER USER */}

        {role === "SUPER_USER" && (
  <>
    <div
      className="feature-card"
      style={{ cursor: "pointer" }}
      onClick={() => setActivePage("users")}
    >
      <h3>
        <FaUsers /> Registered Users
      </h3>

      <p>
        View all registered users.
      </p>
    </div>

    <div
      className="feature-card"
      style={{ cursor: "pointer" }}
      onClick={() => setActivePage("assignManager")}
    >
      <h3>
        <FaUsers /> Assign Managers
      </h3>

      <p>
        Assign developers to managers.
      </p>
    </div>

    <div
      className="feature-card"
      style={{ cursor: "pointer" }}
      onClick={() => setActivePage("allTimesheets")}
    >
      <h3>
        <FaClipboardList /> All Timesheets
      </h3>

      <p>
        View all submitted timesheets.
      </p>
    </div>
  </>
)}

        {/* MANAGER */}

        {role === "MANAGER" && (
          <>
            <div className="feature-card">
              <h3>
  <FaTasks /> Assign Tasks
</h3>
              <p>
                Assign work to developers.
              </p>
            </div>

            <div className="feature-card">
              <h3>
  <FaUsers /> View Team
</h3>
              <p>
                Monitor team performance.
              </p>
            </div>

            <div className="feature-card">
              <h3>
  <FaFileAlt /> Reports
</h3>
              <p>
                Generate project reports.
              </p>
            </div>

            <div className="feature-card">
              <h3>
  <FaProjectDiagram /> Project Status
</h3>
              <p>
                Track project progress.
              </p>
            </div>

            <div
              className="feature-card"
              style={{
                cursor: "pointer",
              }}
              onClick={() =>
                setActivePage("review")
              }
            >
              <h3>
  <FaClock /> Review Timesheets
</h3>

              <p>
                Approve or reject developer
                timesheets.
              </p>
            </div>
          </>
        )}

        {/* DEVELOPER */}

        {role === "DEVELOPER" && (
          <>
            <div className="feature-card">
              <h3>
  <FaTasks /> My Tasks
</h3>
              <p>
                View assigned tasks.
              </p>
            </div>

            <div className="feature-card">
              <h3>
  <FaClipboardList /> Assigned Work
</h3>
              <p>
                Track current work.
              </p>
            </div>

            <div className="feature-card">
              <h3>
  <FaChartBar /> Update Status
</h3>
              <p>
                Update task progress.
              </p>
            </div>

            <div className="feature-card">
              <h3>
  <FaBug /> Bug Reports
</h3>
              <p>
                View and report bugs.
              </p>
            </div>

            <div
              className="feature-card"
              style={{
                cursor: "pointer",
              }}
              onClick={() =>
                setActivePage("timesheets")
              }
            >
              <h3>
  <FaClock /> Add Timesheet
</h3>

              <p>
                Submit daily work hours.
              </p>
            </div>
          </>
        )}

      </div>

      {/* Dynamic Content */}

     {/* Dynamic Content */}

<div
  style={{
    marginTop: "35px",
  }}
>
  {/* SUPER USER */}

{activePage === "users" &&
  role === "SUPER_USER" && (
    <UserList />
)}

{activePage === "assignManager" &&
  role === "SUPER_USER" && (
    <AssignManager />
)}

  {activePage === "users" &&
    role === "SUPER_USER" && (
      <UserList />
  )}

  {activePage === "assignManager" &&
    role === "SUPER_USER" && (
      <AssignManager />
  )}

  {/* DEVELOPER */}

  {activePage === "timesheets" &&
    role === "DEVELOPER" && (
      <TimesheetManagement />
  )}

  {/* MANAGER */}

  {activePage === "review" &&
    role === "MANAGER" && (
      <ManagerTimesheets />
  )}

</div>

    </div>

  </div>

  );
}

export default Dashboard;