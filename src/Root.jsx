import { createBrowserRouter } from "react-router";
import App from "./App";
import Admin from "./Pages/Admin";
import Appdetails from "./Pages/Appdetails";
import Apps from "./Pages/Apps";
import Home from "./Pages/Home";
import Installation from "./Pages/Installation";




const router = createBrowserRouter([
    {
        path: "/",
        Component: App,
        children: [
            {   index: true, 
                loader: ()=> fetch("/data.json"),
                Component: Home
            },
            {   path: "/apps", 
                loader: ()=> fetch("/data.json"),
                Component: Apps},
            {   path: "/installation", 
                loader: ()=> fetch("/data.json"),
                Component: Installation},
            {
                path: "/apps/:appid",
                loader: ()=> fetch("/data.json"),
                Component: Appdetails,
            }
        ]
    },
    {
        path: "/admin",
        Component: Admin
    }
])


export default router;
