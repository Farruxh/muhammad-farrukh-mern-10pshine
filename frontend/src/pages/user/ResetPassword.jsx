import Form from "../../components/Form/Form";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";

function ResetPassword(){
    const {register, handleSubmit} = useForm()
    const navigate = useNavigate()
    const heading = "Reset Your Password"
    const resetPasswordFields = [
        { label : "Email" , input : "email" },
        { label : "New Password" , input : "newPassword" },
        { label : "Confirm New Password" , input : "confirmNewPassword" }
    ]
    const btnText = "Reset Password"
    const handleResetPassword = async (formData) => {
        const res = await fetch("http://localhost:5000/api/v1/users/reset-password" , {
            method : "PATCH" , 
            headers : {"Content-Type" : "application/json"},
            credentials: "include",
            body : JSON.stringify(formData)
        })
        let data
        try {
            data = await res.json()
        } catch {
            console.error(data.message)
        } 
        if (res.ok) {
           alert("Password Reset Successfully")
           navigate("/login") 
        }
        else{
            alert(data.message || "Cannot Reset Password")
        }
    }
    return(
        <>
          <Form 
          heading={heading} 
          fields={resetPasswordFields} 
          btnText={btnText} 
          onSubmit={handleSubmit(handleResetPassword)}
          register={register}
          />
        </>
    )
}

export default ResetPassword