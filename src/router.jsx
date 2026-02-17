import { createBrowserRouter } from "react-router-dom";
import MainLayout from "./layout/MainLayout";
import Home from "./pages/Home";
import About from "./components/About";
import Services from "./components/Services";
import Contact from "./components/Contact";
import Portfolio from "./components/Portfolio";

const router = createBrowserRouter([
    {
        path: "/",
        element: <MainLayout />,
        children: [
            { index: true, element: <Home /> },
            { path:"about", element: <About/> },
            { path:"services", element: <Services/> },
            { path:"contact", element: <Contact/> },
            { path:"portfolio", element: <Portfolio/> },
        ],
    },
]);

export default router;
