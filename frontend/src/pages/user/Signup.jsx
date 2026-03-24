import { useState } from "react"
import Form from "../../components/Form/Form"
import { useForm } from "react-hook-form"
import { useNavigate } from "react-router-dom"
import Dialog from "../../components/DialogBox/Dialog"

function Signup() {
    const {register, handleSubmit} = useForm()
    const navigate = useNavigate()
    const heading = "Sign up to create an account"
    const signupFields = [
        { label : "Username" , input : "username" },
        { label : "Fullname" , input : "fullName" },
        { label : "Email" , input : "email" },
        { label : "Password" , input : "password" }
    ]
    const btnText = "Create Account"
    const footerText = "Already have an account"
    const footerLink = "Log in" 
    const footerHref = "/login"

    const handleSignup = async (formData) => {
        console.log("Signup called", formData);
        const res = await fetch("http://localhost:5000/api/v1/users/register-user" , {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        })
        let data
        try {
          data = await res.json()
        } catch {
          alert(data.message)
        }
        if(res.ok){
            alert("Account created Successfully")
            navigate("/login")
        }
        else{
            alert(data.message || "Sign up failed")
        }
    }

    return(
        <>
          <Form 
            heading = {heading} 
            fields = {signupFields} 
            btnText = {btnText}
            footerText = {footerText} 
            footerLink = {footerLink}
            footerHref = {footerHref}
            onSubmit={handleSubmit(handleSignup)}
            register={register}
          />
        </>
    )
}

export default Signup