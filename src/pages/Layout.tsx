
import { Link, Outlet } from 'react-router'

const Layout = () => {
    return (
        <div>
            <Link to='/'>Home</Link>
            <Link to='Users'>Users</Link>
            <Link to='Todo'>Todo</Link>
            <Outlet />
        </div>
    )
}

export default Layout
