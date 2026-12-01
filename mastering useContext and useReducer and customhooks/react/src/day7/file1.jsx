import React from 'react'
import {useState,useEffect,useReducer,useContext} from "react";
import { useForm } from 'react-hook-form';
import { BrowserRouter,Routes,Route,NavLink,Outlet } from 'react-router';
import { Moon } from 'lucide-react';
//let's code  mother fucker




function DashBoard() {

  return (
    <div>

        <Layout/>

    </div>
  )
}



function Layout(){
    
    
    return <>

    <Navbar/>
    </>
}

function Navbar(){

    return <>
    <div className="navbar w-full px-10 py-3 bg-[#1B2B3F] text-[#D3E4FE] flex justify-between  items-center">
        <div className="logo">
            Dashboard 
        </div>
        <div className="login flex gap-2">
            <div className="themes">
                <Moon />

            </div>
            <div className="btn flex gap-2">
                <button  className="Login ">Login</button>
                <button  className="signup">signup</button>
                
            </div>
        </div>

    </div>
    </>
}




export default DashBoard;