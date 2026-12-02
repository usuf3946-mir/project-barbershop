
import { createBrowserRouter } from "react-router"
import { RouterProvider } from "react-router/dom"

import Home from "./pages/Home"
import Todo from "./pages/Todo"
import Layout from "./pages/Layout"
import Login from "./login"
import Auth from "./Auth"
import Users from "./pages/Users"

const App = () => {
    const router = createBrowserRouter([
        {
            path: "/",
            element: (
                <Auth>
                    <Layout />
                </Auth>
            ),
            children: [
                {
                    index: true,
                    element: <Home />
                },
                {
                    path: "Users",
                    element: <Users />
                },
                {
                    path: "Todo",
                    element:<Todo/>
                }
            ]
        },
        {
            path: "/login",
            element: <Login />
        },
        {
            path: "*",
            element: <h1>NOT FOUND</h1>
        }
    ])

    return <RouterProvider router={router} />
}

export default App
