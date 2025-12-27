import React from "react";
import { Link, Route, Routes, useLocation } from "react-router-dom";
import Home from "./Components/Home";
import Details from "./Components/Details";
import Create from "./Components/Create";
import Edit from "./Components/Edit";
import { AiFillHome } from "react-icons/ai";

function App(){

  const {search,pathname} = useLocation();
  return(
    <div className="h-screen w-screen flex">
      {(pathname != "/" || search.length > 0)&&(
        <Link to="/" className="flex items-center gap-1 text-red-400 absolute left-[17%] top-[4%] py- px-2 border rounded border-blue-400">
          <AiFillHome size={25}  />
          Home</Link>
      )}
      
      <Routes>
        <Route path ="/" element = {<Home />}/>
        <Route path ="/create" element = {<Create />}/>
        <Route path ="/edit/:id" element = {<Edit />}/>
        <Route path = "/details/:id" element = {<Details />}/>  
      </Routes>

      
    </div>
  );
}

export default App;