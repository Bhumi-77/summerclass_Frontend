import axios from "axios";
import { useContext, useState } from "react";
import "./loginpage.css";
import avatar from "../assets/download.jpeg";
import { AuthContext, type  IAuthContext } from "../App";

function Loginform() {
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  useContext<IAuthContext>(AuthContext);
  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPassword(e.target.value);
  };

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const finalData = { email, password };

    axios.post("http://localhost:3000/users/login", finalData)
      .then((response) => {
        const accessToken = response?.data?.accessToken;
        localStorage.setItem("accessToken", accessToken);
        // setAuthState((prev) => ({
        //   ...prev,
        //   isAuth : true,
             
        // }));

        // alert("login successfully");
        window.location.href = "/";
      });
    };
    

return (
  <div className="login-container">

    <img src={avatar} alt="Background" className="bg-image" />

    <div className="form-wrapper">
      <h1 className="form-title">Login Form</h1>
      <form onSubmit={handleSubmit} className="login-box">
        <div>
          <label htmlFor="email">Email:</label>
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={email}
            onChange={handleEmailChange}
          />
        </div>

        <div>
          <label htmlFor="password">Password:</label>
          <input
            type="password"
            name="password"
            placeholder="Enter your password"
            value={password}
            onChange={handlePasswordChange}
          />
        </div>

        <button type="submit" className="login-button">
          Login
        </button>
      </form>
    </div>
  </div>
);
}

export default Loginform;
