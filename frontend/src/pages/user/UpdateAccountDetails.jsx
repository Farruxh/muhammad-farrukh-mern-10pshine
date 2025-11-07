import Form from "../../components/Form/Form";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import Dialog from "../../components/DialogBox/Dialog";
import { useState } from "react";

function UpdateAccountDetails(){
    const {register, handleSubmit} = useForm()
    const navigate = useNavigate()
    const {setIsLoggedIn} = useAuth()
    setIsLoggedIn(true)
    const [isOpen , setIsOpen] = useState(false)
    const heading = "Update your account details"
    const dialogTitle = "Confirm Update your account"
    const dialogMess = "Press ok to update your existing details"
    const onConfirmText = "Ok"
    const onCancelText = "Cancel"
    const updateFields = [
        { label : "Username" , input : "username" },
        { label : "Fullname" , input : "fullName" },
        { label : "Email" , input : "email" },
    ]
    const btnText = "Update Details"
    const handleUpdateDetails = async (formData) => {
      const res = await fetch("http://localhost:5000/api/v1/users/update-account" , {
        method : "PATCH",
        headers : {"Content-Type" : "application/json"},
        credentials: "include",
        body : JSON.stringify(formData)
      })
      let data 
      try {
        data = await res.json()
      } catch {
        alert(data.message)
      }
      if (res.ok) {
        setIsOpen(true)
      }
      else{
        alert(data.message || "Error while updating account details")
      }
    }
    const handleOnConfirm = () => {
      setIsOpen(false)
      navigate("/")
      alert("Account Details Updated Successfully")
    }

    const handleOnCancel = () => {
      setIsOpen(false)
      navigate("/")
      alert("Cannot update your account details")
    }

    return(
        <>
          <Form 
          heading={heading} 
          fields={updateFields} 
          btnText={btnText}
          onSubmit={handleSubmit(handleUpdateDetails)}
          register={register}
          />

          <Dialog
          isOpen={isOpen}
          title={dialogTitle}
          message={dialogMess}
          onConfirmText={onConfirmText}
          onConfirm={handleOnConfirm}
          onCancelText={onCancelText}
          onCancel={handleOnCancel}
          />
        </>
    )
}

export default UpdateAccountDetails