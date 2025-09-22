// Body.js
import React from "react";
import Login from "./Login";
import Browse from "./Browse";
import Layout from "./Layout";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Chatboat from "./Chatboat";

const appRouter = createBrowserRouter([
  {
    path: "/",
    element: <Login />,
  },
  {
    path: "/",
    element: <Layout />, // Layout wraps child routes
    children: [
      {
        path: "/browse", // NO leading slash here
        element: <Browse />,
      },

      {
        path: "/chatbot",
        element: (
          <div>
            <Chatboat />
          </div>
        ),
      },
    ],
  },
]);

const Body = () => {
  return <RouterProvider router={appRouter} />;
};

export default Body;
