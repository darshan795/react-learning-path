import React from 'react'

import { BrowserRouter,Routes,Route,Outlet,NavLink } from 'react-router'

import {Box,BriefcaseBusiness, Section} from "lucide-react";
import Product from './Product';
import ProductPage from './ProductPage';
import "../App.css";

function Navbar(){
    return (<>
    <div className="navbar px-4 py-3 border-b border-[#F5F3F6] w-full flex  justify-between ">
        <div className="icon flex  items-center gap-1 ">

            <Box  strokeWidth={3} size={20} className="bg-black  rounded-[5px] text-white px-1 "/>
           <h1 className="text-[15px] font-[500]"> ProductHub</h1>
        </div>
       
        <div className="pages flex gap-2">
            <div className="home  font-[500] text-[13px] border-b border-transparent  hover:border-black flex items-center transition duration-300">
               <NavLink to="/">Home</NavLink>

            </div>
            <div className="products font-[500] text-[13px] border-b border-transparent  hover:border-black flex items-center transition duration-300">
               <NavLink to="/products">Product</NavLink>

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

        <Navbar/>
        <Outlet/>    
            
    </>
    
}
function Dashboard(){
    return <>
    
    
    <div className="home   h-[calc(100vh-49px)] overflow-y-auto hide-scrollbar ">
        <Section1/>
        <Section2/>
        <Section3/>
    </div>
    
    
    </>







}


function Section1(){

    return <>
        <div className="section1 w-full h-screen snap-start ">
            <div className="details">
                <div className="header">
                    Thoughtful objects for work and home



                </div>
                <div className="details">
                    Discover precision-built audio gear,architectural lighting, and everyday
                    essentials designed to last and bring calm  clarity to your daily routine

                </div>

                <div className="btns">

                </div>
            </div>

            <div className="image">

            </div>
            
            </div>    
    </>
}

function Section2(){
    return <>
    <div className="section2 w-full h-screen snap-start bg-blue-200">


    </div>
    </>
}

function Section3(){
    return <>
    <div className="section3 w-full h-screen  snap-start bg-pink-300"></div>
    </>
}
function Main(){

    return( 
    <>
       
        <Routes>
                <Route path="/" element={<Layout/>}>
                <Route index element={<Dashboard/>}/>

                <Route path="products" element={<Product/>}/>
                <Route path="products/:id" element={<ProductPage/>}/>
                

                
                </Route>

        </Routes>
        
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