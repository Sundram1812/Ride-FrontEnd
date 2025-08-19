import React from "react";
import Hoc from "../components/Hoc";

function Home() {
  return (
    <Hoc>
      <p className="text-shadow-sm shadow-red-400 font-sans">
        Welcome To <span className="text-red-500">Ride</span>
      </p>
    </Hoc>
  );
}

export default Home;
