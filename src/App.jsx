import { useEffect } from "react";
import { RouterProvider } from "react-router-dom";
import { router } from "./routes";

export default function App() {
  useEffect(() => {
    document.documentElement.classList.add("dark");
  }, []);

  return <RouterProvider router={router} />;
}
