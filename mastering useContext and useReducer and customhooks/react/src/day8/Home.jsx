import React from 'react'
//this  will be the main page for the  project demonstrations mother fucker!!!
import { BrowserRouter,Routes,Route } from 'react-router'

import {Box,BriefcaseBusiness} from "lucide-react";
//this is the section that we are  going to have mother fucker !!

function Navbar(){
    return (<>
    <div className="navbar px-4 py-3 border-b border-[#F5F3F6] w-full flex  justify-between ">
        <div className="icon flex  items-center gap-1 ">

            <Box  strokeWidth={3} size={20} className="bg-black  rounded-[5px] text-white px-1 "/>
           <h1 className="text-[15px] font-[500]"> ProductHub</h1>
        </div>
       
        <div className="pages flex gap-2">
            <div className="home  font-[500] text-[13px] border-b border-transparent  hover:border-black flex items-center transition duration-300">
                Home

            </div>
            <div className="products font-[500] text-[13px] border-b border-transparent  hover:border-black flex items-center transition duration-300">
                Products

            </div>
            <div className="categories  font-[500] text-[13px] border-b border-transparent  hover:border-black flex items-center transition duration-300">
                Categories

            </div>

        </div>
        <div className="cart">
            <button className="border bg-[#F5F3F6] font-[500]  text-[13px] px-3  border-none py-[1px] rounded-[15px] flex items-center gap-2">
                <BriefcaseBusiness size={14} />
                Cart</button>


        </div>


    </div>
    </>)

}

function Layout(){

    return <>
        <BrowserRouter>
        <Routes>
            
        </Routes>
        </BrowserRouter>
            
    </>
    
}

function Main(){

    return( 
    <>
        <Navbar/>
    </>)
}







function Home() {



  return (
   <>  
   <BrowserRouter>
        <Main/>
   </BrowserRouter>
   </>
  )
}

export default Home