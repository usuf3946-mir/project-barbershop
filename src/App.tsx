
import { Suspense } from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'

import Layout from './pages/Layout'
import Home from './pages/Home'
import About from './pages/About'
import SwaggerUsers from './pages/SwaggerUsers'
import Todo from './pages/Todo'
import TodoInfo from './pages/TodoInfo'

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
    return (
        <Suspense fallback={<h1 className="p-10 text-center">Loading...</h1>}>
            <RouterProvider router={router} />
        </Suspense>
    )
}

export default App
