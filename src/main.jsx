import "./index.css";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./pages/App.jsx";
import Extras from "./pages/Extras.jsx";
import Controller from "./pages/Controller.jsx";
import Logs from "./pages/Logs.jsx";
import BI from "./pages/BI.jsx";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
  },
  {
    path: "/extras",
    element: <Extras />,
  },
  {
    path: "/bi",
    element: <BI />,
  },
  {
    path: "/controllers",
    element: <Controller />,
  },
  {
    path: "/logs",
    element: <Logs />,
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
