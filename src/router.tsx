import { createBrowserRouter } from "react-router-dom";
import Home from "./pages/Home";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
    loader: async () => {
      const res = await fetch("/data/indonesia_regions.json");
      if (!res.ok) {
        throw new Error("Gagal load data wilayah");
      }
      return res.json();
    },
  },
]);