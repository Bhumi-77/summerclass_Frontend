import axios from "axios";
import { useState } from "react";
import avatar from "./assets/register.jpeg"; 


function RegisterForm() {
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const [username, setusername] = useState("");

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => setName(e.target.value);
  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => setPassword(e.target.value);
  const handleusernameChange = (e: React.ChangeEvent<HTMLInputElement>) => setusername(e.target.value);
  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const finalData = { name, email, password, username };

    axios.post("http://localhost:3000/users/create", finalData)
      .then(() => alert("User registered successfully!"))
      .catch((error) => {
        const errors = error?.response?.data?.message || "An error occurred";
        alert(errors);
      });
  };

 return (
  

  <div className="relative h-screen w-screen">
    
    <div className="absolute top-0 left-0 h-full w-full z-0">
      <img
        src={avatar}
        alt="Background"
        className="w-full h-full object-cover"
      />
      
      <div className="absolute top-0 left-0 w-full h-full bg-black opacity-30" />
    </div>

   
    <div className="relative z-10 h-screen w-screen flex items-center justify-center">
      <div className="bg-white shadow-md rounded-lg p-10 w-full max-w-md">
        <h1 className="text-2xl font-bold mb-2 text-center">Register Form</h1>
        <p className="mb-6 text-center text-gray-500">Register to Continue</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="name" className="block font-medium">Name:</label>
            <input
              type="text"
              name="name"
              placeholder="Enter your name"
              value={name}
              onChange={handleNameChange}
              className="w-full border px-4 py-2 rounded"
              required
            />
          </div>

          <div>
            <label htmlFor="email" className="block font-medium">Email:</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={email}
              onChange={handleEmailChange}
              className="w-full border px-4 py-2 rounded"
              required
            />
          </div>

          <div>
            <label htmlFor="username" className="block font-medium">Username:</label>
            <input
              type="text"
              name="username"
              placeholder="Enter your username"
              value={username}
              onChange={handleusernameChange}
              className="w-full border px-4 py-2 rounded"
              required
            />
          </div>

          <div>
            <label htmlFor="password" className="block font-medium">Password:</label>
            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              value={password}
              onChange={handlePasswordChange}
              className="w-full border px-4 py-2 rounded"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full py-2 bg-yellow-500 text-black rounded hover:bg-white"
          >
            Register
          </button>
        </form>
      </div>
    </div>
  </div>
  
);
}
export default RegisterForm;
