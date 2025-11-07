import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { useAuth } from "./context/AuthContext";
import App from "../src/App";
import Home from "./pages/user/Home";
import Landing from "./pages/user/Landing";
import Login from "./pages/user/Login";
import Signup from "./pages/user/Signup";
import ChangePassword from "./pages/user/ChangePassword";
import UpdateAccountDetails from "./pages/user/UpdateAccountDetails";
import ResetPassword from "./pages/user/ResetPassword";
import AddNotes from "./pages/notes/AddNotes";
import NoteDetails from "./pages/notes/NoteDetails.jsx";
import { getSingleNoteLoader } from "./loader/singlenoteLoader.js";
import { notesLoader } from "./loader/notesloader.js";
import EditNotes from "./pages/notes/EditNotes.jsx";
import SearchNotes from "./components/Header/SearchNotes.jsx";
import Profile from "./pages/user/Profile.jsx";

export default function AppRoutes(){
    const { isLoggedIn } = useAuth()

    return(
        <RouterProvider router = {createBrowserRouter([
        {
           path : "/",
           element : <App showHeader={true} showFooter={true}/>,
           children : [
            {
                index : true,
                element : isLoggedIn ? <Home /> : <Landing />,
                loader: isLoggedIn ? notesLoader : undefined
            },
            {
                path : "login",
                element : <Login />
            },
            {
                path : "signup",
                element : <Signup />
            },
            {
                path : "change-password",
                element : isLoggedIn ? <ChangePassword /> : <Login />
            },
            {
                path : "update-account",
                element : isLoggedIn ? <UpdateAccountDetails /> : <Login />
            },
            {
                path : "reset-password",
                element : <ResetPassword />
            },
            {
                path : "user-profile",
                element : isLoggedIn ? <Profile /> : <Landing />
            },
            {
                path : "add-note",
                element : isLoggedIn ? <AddNotes /> : <Login />
            },
            {
                path : "note/:notesId",
                element: <NoteDetails />,
                loader: getSingleNoteLoader
            },
            {
                path: "note/:notesId/edit",
                element: <EditNotes />,
                loader: getSingleNoteLoader
            },
            {
                path: "search",
                element: <SearchNotes />
            }
           ]
        }
        ]) } 
        />
    )
}