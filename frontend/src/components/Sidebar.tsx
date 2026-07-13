import {
  FaHome,
  FaUsers,
  FaClock,
  FaTasks,
  FaChartBar,
  FaSignOutAlt,
  FaUserTie,
  FaClipboardList,
} from "react-icons/fa";

type Props = {
  role: string;
  activePage: string;
  sidebarOpen: boolean;
  setActivePage: (page: string) => void;
  logout: () => void;
};

function Sidebar({
  role,
  activePage,
  sidebarOpen,
  setActivePage,
  logout,
}: Props) {
  return (
    <div
      className={
        sidebarOpen
          ? "sidebar"
          : "sidebar collapsed"
      }
    >
      <h2 className="logo">
        {sidebarOpen ? "TimeTracker" : "TT"}
      </h2>

      {/* Dashboard */}

      <button
        className={
          activePage === "dashboard"
            ? "menu active-menu"
            : "menu"
        }
        onClick={() =>
          setActivePage("dashboard")
        }
      >
        <FaHome />
        {sidebarOpen && "Dashboard"}
      </button>

     

{role === "SUPER_USER" && (
  <>
    <button
      className={
        activePage === "users"
          ? "menu active-menu"
          : "menu"
      }
      onClick={() =>
        setActivePage("users")
      }
    >
      <FaUsers />
      {sidebarOpen && "Registered Users"}
    </button>

    <button
      className={
        activePage === "assignManager"
          ? "menu active-menu"
          : "menu"
      }
      onClick={() =>
        setActivePage("assignManager")
      }
    >
      <FaUserTie />
      {sidebarOpen && "Assign Managers"}
    </button>

    <button
      className={
        activePage === "allTimesheets"
          ? "menu active-menu"
          : "menu"
      }
      onClick={() =>
        setActivePage("allTimesheets")
      }
    >
      <FaClipboardList />
      {sidebarOpen && "All Timesheets"}
    </button>
  </>
)}

      {/* DEVELOPER */}

      {role === "DEVELOPER" && (
        <button
          className={
            activePage === "timesheets"
              ? "menu active-menu"
              : "menu"
          }
          onClick={() =>
            setActivePage("timesheets")
          }
        >
          <FaClock />
          {sidebarOpen && "My Timesheets"}
        </button>
      )}

      {/* MANAGER */}

      {role === "MANAGER" && (
        <>
          <button
            className={
              activePage === "review"
                ? "menu active-menu"
                : "menu"
            }
            onClick={() =>
              setActivePage("review")
            }
          >
            <FaTasks />
            {sidebarOpen &&
              "Review Timesheets"}
          </button>

          <button
            className={
              activePage === "reports"
                ? "menu active-menu"
                : "menu"
            }
            onClick={() =>
              setActivePage("reports")
            }
          >
            <FaChartBar />
            {sidebarOpen && "Reports"}
          </button>
        </>
      )}

      {/* Logout */}

      <button
        className="menu logout-menu"
        onClick={logout}
      >
        <FaSignOutAlt />
        {sidebarOpen && "Logout"}
      </button>
    </div>
  );
}

export default Sidebar;