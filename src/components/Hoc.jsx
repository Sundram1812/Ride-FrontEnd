import React from "react";

function Hoc({children}) {
  return <div className="text-gray-300 min-h-[86vh] flex items-center justify-center font-extrabold text-4xl text-wrap text-center mt-5 py-3 rounded-md bg-gray-800 -z-10 "> 
    {children}
  </div>;
}

export default Hoc;
