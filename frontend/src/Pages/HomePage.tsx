import { useContext } from "react";
import { AuthContext } from "../App";
import AuthHomePage from "../components/HomePage/AuthHomePage";
import UnAuthHomePage from "../components/HomePage/UnAuthHomepage";
import avatar from "../assets/register.jpeg";

function HomePage() {
  const { isAuth } = useContext(AuthContext);

  return (
    <div className="relative min-h-screen">
      {/* Background Image */}
      <div className="absolute top-0 left-0 w-full h-full z-0">
        <img
          src={avatar}
          alt="Background"
          className="w-full h-full object-cover"
        />
        {/* Optional overlay to darken image for readability */}
        <div className="absolute top-0 left-0 w-full h-full bg-black opacity-30" />
      </div>

      {/* Page Content */}
      <div className="relative z-10">
        {isAuth ? <AuthHomePage /> : <UnAuthHomePage />}
      </div>
    </div>
  );
}

export default HomePage;
