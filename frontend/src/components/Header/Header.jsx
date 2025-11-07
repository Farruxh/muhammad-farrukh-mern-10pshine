import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import AccountMenu from "./AccountMenu";
import { useAuth } from "../../context/AuthContext";
import Logout from "../Buttons/Logout";
export default function Header() {
  const {isLoggedIn} = useAuth()
  const [searchText, setSearchText] = useState("");
  const navigate = useNavigate()

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      navigate(`/search?text=${searchText}`);
      // setSearchText("");
    }
  };

  const handleLogoClick = () => {
    setSearchText(null);
     navigate("/");
      
  }

  return (
    <header className="flex justify-between items-center px-5 py-3 bg-gradient-to-br from-[#232526] to-[#414345] text-gray-200">
      <button onClick={handleLogoClick}>
        <h1 className="text-xl font-semibold cursor-pointer">MyNotes</h1>
      </button>

      {isLoggedIn ? (
        <>
          <input
            type="text"
            placeholder="Search notes..."
            className="bg-[#1a1a1a] px-3 py-2 rounded-md text-md text-center text-white focus:outline-none w-100"
            onChange={e => setSearchText(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          <div className="flex items-center space-x-4 justify-end">
            <Logout />
            <AccountMenu />
          </div>
        </>
      ) : (
        <div className="space-x-4">
          <Link to="/login">
            <button className="px-4 py-2 rounded-md bg-[#9c92927d] hover:bg-[#7f76767d] text-gray-100 cursor-pointer">Login</button>
          </Link> 
          <Link to="/signup">
            <button className="px-4 py-2 rounded-md bg-[#9c92927d] hover:bg-[#7f76767d] text-white cursor-pointer">Sign Up</button>
          </Link>
        </div>
      )}
    </header>
  );
}
