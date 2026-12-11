
import { NavLink, Outlet } from 'react-router-dom'

export default function Layout() {
    return (
        <div className="app">
            <header className="header">
                <div className="logo">
                    User<span>Hub</span>
                </div>

                <nav className="navigation">
                    <NavLink to="/">Home</NavLink>
                    <NavLink to="/about">About</NavLink>
                    <NavLink to="/swagger-users">Swagger CRUD</NavLink>
                    <NavLink to="/todo">Jotai Todo</NavLink>
                </nav>
            </header>

            <main className="main">
                <Outlet />
            </main>
        </div>
    )
}
