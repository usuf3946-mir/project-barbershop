
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import Layout from "./pages/Layout";
import Home from "./pages/Home";
import Users from "./pages/Users";
import Todo from "./pages/Todo";
import ApiUsers from "./components/ApiUsers";
import Login from "./login";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "users",
        element: <Users />,
      },
      {
        path: "todo",
        element: <Todo />,
      },
      {
        path: "mockapi",
        element: <ApiUsers />,
      },
    ],
  },
  {
    path: "/login",
    element: <Login />,
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
