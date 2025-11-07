import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useState } from "react";
import Dialog from "../DialogBox/Dialog";

export default function DeleteAccount(){
    const [isOpen , setIsOpen] = useState(false)
    const navigate = useNavigate()
    const {setIsLoggedIn} = useAuth()
    const dialogTitle = "Confirm Delete Account"
    const dialogMes = "Are you sure, you want to delete your account?"
    const onConfirmText = "Cancel"
    const onCancelText = "Delete Account"

    const handleOnClick = async () => {
        setIsOpen(true)
    }

    const handleOnConfirm = async () => {
        setIsOpen(false)
        try {
            const res = await fetch("/api/v1/users/delete-account" , {
            method : "DELETE",
            headers : { "Content-Type" : "application/json"},
            credentials : "include"
        })
        const data = await res.json()
        if (res.ok) {
            setIsLoggedIn(false)
            navigate("/")
            alert("Account deleted Successfully")
        }
        else{
            alert(data.message || "Cannot delete account")
        }
        } catch (error) {
            alert("Something went wrong")
        }
    }

    const handleOnCancel = () => {
        setIsOpen(false)
        setIsLoggedIn(true)
        navigate("/")
    }

    return(
        <>
        <button 
        className="block px-4 py-2 text-sm text-red-600 data-focus:bg-white/5 data-focus:text-red-500 data-focus:outline-hidden cursor-pointer"
        onClick = {handleOnClick}>Delete Account</button>

        <Dialog 
            isOpen={isOpen}
            title={dialogTitle}
            message={dialogMes}
            onConfirmText={onConfirmText}
            onConfirm={handleOnCancel}
            onCancelText={onCancelText}
            onCancel={handleOnConfirm}
        />
        </>
    )
}