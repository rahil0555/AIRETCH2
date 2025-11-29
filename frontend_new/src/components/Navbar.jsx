import { Link, useLocation, useNavigate } from "react-router-dom";

export default function Navbar() {
  const location = useLocation();
  const nav = useNavigate();

  const isAuthPage =
    location.pathname === "/login" || location.pathname === "/signup";

  const handleLogoClick = () => {
    if (isAuthPage) nav("/login");
    else nav("/dashboard");
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    nav("/login");
  };

  return (
    <nav
      style={{
        background: "rgba(0,0,0,0.35)",
        backdropFilter: "blur(10px)",
        padding: "14px 24px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        borderBottom: "1px solid rgba(255,255,255,0.08)",
        position: "sticky",
        top: 0,
        zIndex: 1000,
        color: "white",
      }}
    >
      <div
        onClick={handleLogoClick}
        style={{ fontWeight: "bold", fontSize: 20, cursor: "pointer" }}
      >
        AirTech
      </div>

      <div style={{ display: "flex", gap: 18, fontSize: 15 }}>
        {!isAuthPage ? (
          <>
            <Link to="/dashboard" style={{ color: "white", textDecoration: "none" }}>
              Dashboard
            </Link>
            <Link to="/home" style={{ color: "white", textDecoration: "none" }}>
              Take Test
            </Link>
            <Link to="/analytics" style={{ color: "white", textDecoration: "none" }}>
              Analytics
            </Link>
            <Link to="/drills" style={{ color: "white", textDecoration: "none" }}>
              Drills
            </Link>
            <span
              onClick={handleLogout}
              style={{ cursor: "pointer", textDecoration: "underline" }}
            >
              Logout
            </span>
          </>
        ) : (
          <>
            <Link to="/login" style={{ color: "white", textDecoration: "none" }}>
              Login
            </Link>
            <Link to="/signup" style={{ color: "white", textDecoration: "none" }}>
              Sign Up
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}
