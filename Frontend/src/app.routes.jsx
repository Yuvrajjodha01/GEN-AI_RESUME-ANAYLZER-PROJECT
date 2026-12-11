import {createBrowserRouter} from "react-router";
import Register from "./auth/pages/Register.jsx";
import Login from "./auth/pages/Login.jsx";
import Protected from "./auth/component/protected.jsx";
import Home from './interview/pages/Home.jsx'
import Interview from "./interview/pages/interview.jsx";

export const router = createBrowserRouter([
    {
        path: "/Login",
        element: <Login />
    },
    {
        path: "/Register",
        element: <Register />
    },
    {
        path:"/",
        element:<Protected><Home /></Protected>

    },{
        path:'/interview/:interviewId',
        element: <Protected><Interview /></Protected>
    }
])