import React from 'react'
import {useState,useEffect,useReducer,useContext,createContext} from "react";
import { useForm } from 'react-hook-form';
import { BrowserRouter,Routes,Route,NavLink,Outlet } from 'react-router';
import { Moon,LayoutGrid ,Users} from 'lucide-react';
//let's code  mother fucker
//let's make the ui  of the remainging first  and then we are going   to deploy it  mother fucker !!!

import Home from './Home';
import User from './Users';

const themeContext=createContext();


function DashBoard() {

    const [theme,setTheme]=useState(true);
    const handleTheme=()=>{
        console.log("this is the fucking  buddy!!");
        setTheme((prev)=>!prev);
        console.log(theme)
    }

    
  return (
    <div>
    <BrowserRouter>
    <themeContext.Provider  value={{theme,handleTheme}}>

     <Main/>
     </themeContext.Provider>
     
     </BrowserRouter>
    

    </div>
  )
}


function Main(){    

    
    return <>
        <Routes>
        <Route path="/" element={<Layout/>}>
        <Route path="home" element={<Home/>}></Route>

        <Route path="users" element={<User/>}></Route>
         <Route path="*" element={<NotFound/>}/>

        
        
        </Route>


        </Routes>

       
    </>
}


function Layout(){
    //here // we use flex-1 it makes  it occupy the  remaining space  after the  navbar  
    // min-h-0 Allow this element to shrink below its content's natural minimum height.
    
    return <>
    <div className="main  h-screen flex flex-col overflow-hidden">
    <Navbar/>

    <div className="submain flex flex-1 min-h-0">

    <Sidebar/>
    <Outlet/>
    </div>

    </div>
    </>
}

function Navbar(){

    const {handleTheme}=useContext(themeContext);


    return <>
    <div className="navbar border-b  border-[#424754] w-full px-10 py-3 bg-[#1B2B3F] text-[#D3E4FE] flex justify-between  items-center">
        <div className="logo text-[15px] font-[500]">
            Dashboard 
        </div>
        <div className="login flex gap-2 items-center">
            <div className="themes">
                <button className='theme' onClick={handleTheme} >
                <Moon size={16} />
                </button>

            </div>
            <div className="btn flex gap-2">
                <button  className="Login  bg-[#ADC6FF] px-2 rounded-[5px] text-[#002E6A] text-[13px]">Add User</button>
                {/* <button  className="signup   bg-[#ADC6FF] px-2 rounded-[5px] text-[#002E6A] text-[13px]">signup</button> */}
                
            </div>
        </div>

    </div>
    </>
}


function Sidebar(){


return <>
    <div className="sidebar h-screen items-center gap-3 w-50 border-r border-[#424754]  bg-[#1B2B3F] flex flex-col">

        <div className="icons">

        </div>
        <div className="routes flex flex-col gap-2">
                <div className="dashboard  flex  items-center gap-1   hover:border-[#424754] rounded-[5px]  hover:bg-[#424754] w-[160px] text-[13px] px-2  py-1 text-[#D3E4FE] ">
                   <LayoutGrid size={13} /> <NavLink to="/home">Dashboard</NavLink>

                </div>
                <div className="users flex  items-center gap-1  hover:bg-[#424754] rounded-[5px]  hover:border-[#424754] w-[160px] text-[13px] px-2  py-1 text-[#D3E4FE] ">
                   <Users  size={13}/> <NavLink to="/users">Users</NavLink>
                </div>
        </div>
        

    </div>
    
    </>
}




function NotFound(){
    return <>
    Error there is no  such  page !!
    </>
}
export default DashBoard;