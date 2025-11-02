import { useState } from "react";
import Form from "../../components/Form/Form";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import Dialog from "../../components/DialogBox/Dialog";

function ChangePassword(){
    const {register , handleSubmit, getValues} = useForm()
    const navigate = useNavigate()
    const [isOpen , setIsOpen] = useState(false)
    const heading = "Change your current password"
    const btnText = "Change Password"
    const onConfirmText = "Ok"
    const onCancelText = "Cancel"
    const dialogTitle = "Confirm Change Password"
    const dialogMess = "Press Ok to change your current password"
    const changePasswordFields = [
        {label : "Current Password" , input : "currentPassword"},
        {label : "New Password" , input : "newPassword"}
    ]
    const handleChangePassword = () => {
        setIsOpen(true)
    }
    const handleOnConfirm = async () => {
    const formData = getValues(); // ✅ Get latest form values here
    setIsOpen(false);

    try {
      const res = await fetch("/api/v1/users/change-password", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
        credentials: "include",
      });

      const data = await res.json();

      if (res.ok) {
        alert("Password changed successfully");
        navigate("/");
      } else {
        alert(data.message || "Password cannot be updated");
      }
    } catch (error) {
      alert("Something went wrong");
    }
  };
    const handleOnCancel = () => {
        setIsOpen(false)
        navigate("/")
        // alert("Password Does not change")
    }

    return(
        <>
            <Form 
                heading={heading}
                fields={changePasswordFields}
                btnText={btnText}
                onSubmit={handleSubmit(handleChangePassword)}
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

export default ChangePassword