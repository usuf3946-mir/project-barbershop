
import { NavLink, Outlet } from "react-router-dom";
import UserDialog from "../components/UserDialog";

const Layout = () => {
  return (
    <div className="application">
      <header className="main-header">
        <div className="brand">
          UserPanel
        </div>

        <nav className="main-navigation">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/users">Users</NavLink>
          <NavLink to="/todo">Todo</NavLink>
          <NavLink to="/mockapi">MockAPI</NavLink>
          <NavLink to="/login">Login</NavLink>
        </nav>
      </header>

      <main className="main-content">
        <Outlet />
      </main>

      <UserDialog />
    </div>
  );
};

export default Layout;
