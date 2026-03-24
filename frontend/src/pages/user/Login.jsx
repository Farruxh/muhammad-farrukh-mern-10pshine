import { useForm } from "react-hook-form";
import Form from "../../components/Form/Form";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";

function Login(){
    const {register, handleSubmit} = useForm()
    const { setIsLoggedIn } = useAuth()
    const navigate = useNavigate()
    const heading = "Log in to your account"
    const loginFields = [
        { label : "Email" , input : "email" },
        { label : "Password" , input : "password" },
    ]
    const resPassword = "Forgot Password"
    const btnText = "Log in"
    const footerText = "Don't have an account"
    const footerLink = "Create One" 
    const footerHref = "/signup"

    const handleLogin = async (formData) => {
      const response = await fetch("/api/v1/users/login" , {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(formData)
      })
      let data;
      try {
        data = await response.json();
      } catch {
        alert(data.message)
      } 
      if(response.ok){
        setIsLoggedIn(true)
        navigate("/")
        alert(data.message)
      }
      else{
        alert(data.message || "Login Failed")
      }
    }

    return (
        <>
          <Form 
            heading = {heading} 
            fields = {loginFields}
            resPassword = {resPassword}  
            btnText = {btnText}
            footerText={footerText} 
            footerLink={footerLink} 
            footerHref={footerHref}
            onSubmit = {handleSubmit(handleLogin)}
            register = {register}
          />
        </>
    )
}

export default Login