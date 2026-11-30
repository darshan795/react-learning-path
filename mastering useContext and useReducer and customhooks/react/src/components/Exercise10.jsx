import React from 'react'
import { BrowserRouter,Routes,Route,Outlet,NavLink } from 'react-router'

import RegistrationForm from './Exercise9'





function Navbar(){
    return <>
    <div className="navbar px-10 py-4 bg-blue-400 flex justify-between">

        <div className="navlinks flex gap-10">
<NavLink to="/">Home</NavLink>
<NavLink to="/about">About</NavLink>
<NavLink to="/dashboard">DashBoard</NavLink>


        </div>
        <div className="login">
            <NavLink to="/login">Login</NavLink>
            
        </div>
    </div>
    
    </>

}

function Sidebar(){
    return <>
    <div className="sidebar h-screen w-50 bg-blue-400">
        <div className="sidebar-contents px-10 py-5">
            Side bar
        </div>
        
    </div>
    </>

}

function Home(){
    
    return <>Home</>

}

function Login(){   

    return <>
     <RegistrationForm/></>


}

function About(){
    return <>About page</>
}
function Dashboard(){
    return <> DashBoards</>
}


function Main(){
    return <>
    <Navbar/>
    <div className="sub-main flex">
        <Sidebar/>
    <Outlet/>
    </div>
    
    
    </>
}

function ProtectedRoute({login}){

    if(!login){
        return <> please  login  first </>
        
    }else{
        return <>
        <Outlet/>
        </>
    }

}

function Layout(){
    
    return <>
    
    <Routes>

        <Route path="/" element={<Main/>}>


        <Route index element={<Home/>}></Route>
        <Route path="login" element={<Login/>}></Route>

        <Route path="/" element={<ProtectedRoute login={true}/>}>
          <Route path="about" element={<About/>}></Route>
            <Route path="dashboard" element={<Dashboard/>}></Route>
             
            </Route>
        </Route>


    </Routes>
    
    
    
    </>
}

function Exercise10() {
  
  
    return (
        <>

        <BrowserRouter>
        <Layout/>
        
        </BrowserRouter>
        </>
   
  )
}

export default Exercise10