import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  Outlet,
} from "react-router-dom";

import { useState } from "react";


import Login from "./pages/Login";
import Register from "./pages/Register";

import Dashboard from "./pages/Dashboard";
import Leads from "./pages/Leads";
import Analytics from "./pages/Analytics";
import Settings from "./pages/Settings";


import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";





function Protected({ children }) {


  const token = localStorage.getItem("token");


  return token
    ? children
    : <Navigate to="/login" replace />;


}








function DashboardLayout(){


  const [open,setOpen] = useState(false);



  return (

    <div className="
    min-h-screen
    bg-gray-100
    ">


      <Sidebar

        open={open}

        setOpen={setOpen}

      />





      <div className="
      lg:ml-72
      ">


        <Navbar

          setOpen={setOpen}

        />



        <main>

          <Outlet />

        </main>



      </div>



    </div>


  );

}









export default function App(){


return (

<BrowserRouter>


<Routes>



{/* Default */}

<Route

path="/"

element={
<Navigate to="/dashboard" />
}

/>





{/* Auth */}


<Route

path="/login"

element={<Login />}

/>



<Route

path="/register"

element={<Register />}

/>







{/* Protected CRM Layout */}


<Route

element={

<Protected>

<DashboardLayout />

</Protected>

}

>


<Route

path="/dashboard"

element={<Dashboard />}

/>


<Route

path="/leads"

element={<Leads />}

/>



<Route

path="/analytics"

element={<Analytics />}

/>



<Route

path="/settings"

element={<Settings />}

/>



</Route>






</Routes>


</BrowserRouter>


);

}