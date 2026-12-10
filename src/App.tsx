
import { createBrowserRouter, RouterProvider } from 'react-router-dom'

import Layout from './pages/Layout'
import Home from './pages/Home'
import About from './pages/About'
import SwaggerUsers from './pages/SwaggerUsers'
import Todo, { TodoInfo } from './pages/Todo'

const router = createBrowserRouter([
    {
        path: '/',
        element: <Layout />,
        children: [
            {
                index: true,
                element: <Home />
            },
            {
                path: 'about',
                element: <About />
            },
            {
                path: 'swagger-users',
                element: <SwaggerUsers />
            },
            {
                path: 'todo',
                element: <Todo />
            },
            {
                path: 'todo/:id',
                element: <TodoInfo />
            }
        ]
    }
])

function App() {
    return <RouterProvider router={router} />
}

export default App
