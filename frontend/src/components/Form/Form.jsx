import { Link } from "react-router-dom"
export default function Form( {heading , fields , btnText , footerText, footerLink, footerHref, onSubmit, register} ) {
  return (
    <>
    <div className="flex min-h-screen flex-col justify-center items-center  px-6 py-12">
      <div className="w-full max-w-md bg-gradient-to-br from-[#232526] to-[#414345] p-8 text-white rounded-2xl shadow-lg">
        <div className="sm:mx-auto sm:w-full sm:max-w-sm">
          <h2 className="mb-6 text-center text-2xl/9 font-bold tracking-tight text-white"> {heading}</h2>
        </div>
        <div className="mt-3 sm:mx-auto sm:w-full sm:max-w-sm">
          <form onSubmit={onSubmit} className="space-y-3">
            {fields.map((field , index) => (
                <div key={index}>
                  <label htmlFor="email" className="block text-sm/6 font-medium text-gray-100">
                    {field.label}
                  </label>
                  <div className="mt-2">
                    <input
                      id={field.input}
                      name={field.input}
                      {...register(field.input)}
                      type={field.input}
                      required
                      autoComplete={field.input}
                      className="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-[#9c92927d] sm:text-sm/6"
                    />
                  </div>
                </div>
           ))}
            <div>
              <button
                type="submit"
                className="mt-7 flex w-full justify-center rounded-md cursor-pointer bg-[#9c92927d] hover:bg-[#7f76767d] text-gray-200 px-3 py-1.5 text-sm/6 font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9c92927d]"
              >
                {btnText} 
              </button>
            </div>
            
          </form>
          { btnText === "Log in" && (
            <p className="mt-1 text-end text-sm/6 text-red-600 hover:text-red-500">
              <Link to="/reset-password">
              Forgot Password
              </Link>
            </p>
          )}
          {footerText && (
          <p className="mt-4 text-center text-sm/6 text-white">
            {footerText}{' '}
            <Link to={footerHref} className="font-semibold text-[#faeaea7d] hover:text-[#d7c8c87d]">
              {footerLink}
            </Link>
          </p>
          )}
          
        </div>
      </div>
    </div>
    </>
  )
}

