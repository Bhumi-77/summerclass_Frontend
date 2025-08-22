import { useContext } from "react";
import { NavLink } from "react-router-dom";
import { AuthContext } from "../App";

function NavBar() {

  // const accessToken = localStorage.getItem("accessToken");
  const {isAuth, setAuthState} = useContext(AuthContext);

  const handleLogout =() => {
    localStorage.removeItem("accessToken");
    setAuthState((prev) => ({
      ...prev,
      isAuth: false,
    }));
  };
  
  return (
    <div className="bg-yellow-100  ">
      <nav className="flex justify-center space-x-6 p-2">
        <NavLink to="/" className="text-black-700 ">Home</NavLink>
        <NavLink to="/about" className="text-black-700 ">About</NavLink>
        {isAuth ? (
          <>
          <NavLink to="/profile">Profile</NavLink>
          <NavLink to="questionset/list">QuestionSet</NavLink>
          <button onClick={handleLogout}>Logout</button>
          </>
        ) : (

          <>
           <NavLink to="/register" className="text-black-700 hover:underline">Register</NavLink>
        <NavLink to="/login" className="text-black-700 hover:underline">Login</NavLink>
          </>
        )}
       
      </nav>
    </div>
  );
}

export default NavBar;
