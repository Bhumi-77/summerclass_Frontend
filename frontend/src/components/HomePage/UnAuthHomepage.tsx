import React from "react";
import { NavLink } from "react-router-dom";
// import pondJpeg from "./pond.jpg"; // Uncomment and use if you need the image


function NatureHomePage() {
  return (
    <div className="relative h-screen w-screen overflow-hidden bg-gradient-to-b from-sky-400 to-green-300">
      
      {/* Sun */}
      {/* <div className="absolute top-10 right-10 text-7xl sun">☀️</div> */}

      {/* Birds */}
      {/* <div className="absolute top-20 left-0 text-3xl bird">🕊️🕊️</div> */}
      

      {/* Home (left side) */}
      {/* <div className="absolute bottom-20 left-20 text-7xl">🏠</div> */}

      {/* Big Pond on the right side with curly outline */}
      {/* <div className="absolute bottom-0 right-0 w-1/2 h-1/2 bg-blue-400 border-4 border-blue-600"
        style={{
          borderRadius: "45% 55% 60% 40% / 55% 45% 35% 65%",
        }}
      ></div> */}

      {/* Trees on left side */}
      {/* <div className="absolute bottom-20 left-40 flex space-x-4 text-6xl">
        <div className="tree">🌳</div>
        <div className="tree" style={{ animationDelay: "1s" }}>🌴</div>
        <div className="tree" style={{ animationDelay: "2s" }}>🌳</div>
      </div> */}

      {/* Foreground content */}
      {/* <div className="relative z-10 flex items-center justify-center h-full">
        <h1 className="text-4xl font-bold text-white drop-shadow-lg bg-black/30 px-6 py-3 rounded-lg">
          Welcome to My Animated Nature HomePage
        </h1>
      </div> */}


  {/* Navbar */}
 

  {/* Video Section Below Navbar */}

    <video
      autoPlay
      loop
      muted
      playsInline
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        height: "600px", // height of the video section
        objectFit: "cover",
      }}
    >
      <source src="/animation.mp4" type="video/mp4" />
      Your browser does not support the video tag.
    </video>


  {/* Page Content */}
  
</div>


  
  );
}

export default NatureHomePage;
