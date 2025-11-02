import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useState } from "react";
import Dialog from "../DialogBox/Dialog";

export default function Logout(){
    const navigate = useNavigate()
    const { setIsLoggedIn } = useAuth()
    const [isOpen , setIsOpen] = useState(false)
    const dialogTitle = "Confirm Logout?"
    const dialogMes = "Are you sure you want to logout your account?"
    const onConfirmText = "Log out"
    const onCancelText = "Cancel"

    const handleLogOut = async () => {
      setIsOpen(true)
    }

    const handleOnConfirm = async () => {
    try {
      const res = await fetch("/api/v1/users/logout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include"
      });

      if (res.ok) {
        alert("Account logged out successfully");
        setIsLoggedIn(false);
        navigate("/");
      } else {
        alert(err.message || "Logout failed");
      }
    } catch (err) {
      console.error(err);
      alert("Something went wrong during logout");
    }
  };

    const handleOnCancel = () => {
        setIsOpen(false)
    }

    return(
        <>
        <button 
        onClick={handleLogOut} 
        className="cursor-pointer px-3 py-2 text-sm rounded-md bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-semibold">
            Logout
        </button>

        <Dialog 
        isOpen={isOpen}
        title={dialogTitle}
        message={dialogMes}
        onConfirmText={onCancelText}
        onConfirm={handleOnCancel}
        onCancelText={onConfirmText}
        onCancel={handleOnConfirm}
        />
        </>
    )
}