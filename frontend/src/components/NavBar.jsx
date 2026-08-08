import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./NavBar.css";

function NavBar() {

  const { isAuthenticated, logout } = useAuth();

  const location = useLocation();
  const dashboardPages =
    location.pathname === "/dashboard" ||
    location.pathname === "/completed-tasks";

  const hideLandingLinks =
    location.pathname === "/login" ||
    location.pathname === "/register";



  return (
    <header className="nav-bar">

      {/* Logo */}
      <div className="nav-brand">
        <Link to="/">
          StudyFlow AI
        </Link>
      </div>


      {/* Navigation */}
      <div className="nav-links">

        {
            dashboardPages ? (

<>
<a href="/dashboard#add-task">
    Add Task
</a>


<a href="/dashboard#studyplan">
    Generate Study Plan
</a>


            <Link to="/completed-tasks">
                Completed Tasks
            </Link>

</>


)

:
  !hideLandingLinks && (
    <>
  <Link to="/">
    Home
</Link>


<Link to="/#about">
    About Us
</Link>


<Link to="/#services">
    Services
</Link>


<Link to="/#features">
    Features
</Link>
    </>
  )
}


        {isAuthenticated ? (
  <>

    {!dashboardPages && (
      <Link to="/dashboard">
        Dashboard
      </Link>
    )}

    <button 
      type="button" 
      onClick={logout}
    >
      Logout
    </button>

  </>
)
         : (
          <>
            <Link to="/login">
              Login
            </Link>


            <Link to="/register">
              Register
            </Link>
          </>
        )}

      </div>

    </header>
  );
}

export default NavBar;