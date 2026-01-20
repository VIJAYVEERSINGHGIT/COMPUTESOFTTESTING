import React from "react";
import {Routes,Route} from "react-router-dom";
import Dashboard from "./TeacherDashboard";
import Teacherlogin from "./login"; 
function App(){

  return(
     <Routes>
      <Route path="/Dashboard" element={<Dashboard/>} />
      <Route path="/teacherlogin" element={<Teacherlogin/>}/>
        


     </Routes>


  );



}

export default App;