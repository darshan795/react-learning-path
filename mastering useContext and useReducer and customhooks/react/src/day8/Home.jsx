import React from 'react'

import { BrowserRouter,Routes,Route,Outlet,NavLink,Link } from 'react-router'

import {Box,BriefcaseBusiness, Section,ShoppingCart,ArrowRight,Star,CircleLetterC} from "lucide-react";
import {QueryClient,QueryClientProvider,useQuery} from "@tanstack/react-query";
import Product from './Product';
import ProductPage from './ProductPage';
import "../App.css";
import heroImage from "../assets/pic1.jpg";
import axios from "axios";
import { usePcontext,Pcontext } from './ProductContext';

import PRcontext from './ProductContext';

const API_URL = import.meta.env.VITE_API_URL;





     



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
         <Footer/>
    </div>
    
    
    </>







}


function Section1(){

    return <>
        <div className="section1 w-full h-screen snap-start flex justify-center py-10   ">
            <div className="details h-120 w-140  flex flex-col gap-4   justify-center px-10">
                <div className="header text-[45px] flex flex-col">
                  <span>Thoughtful objects </span> 
                   <span>for work and home.</span>
                  



                </div>
                <div className="details text-[12px] text-zinc-500">
                    Discover precision-built audio gear,architectural lighting, and everyday<br/>
                    essentials designed to last and bring calm  clarity to your daily routine

                </div>

                <div className="button flex gap-2">
                    <button className="btns bg-black px-4 py-2 rounded-[20px] text-white text-[11px] flex items-center justify-center gap-1 ">Shop Now <ArrowRight  className="py-[1px]" size={13} /></button>
                    <button className="btns px-4 py-2 rounded-[20px]  border border-[#F5F3F6]  text-[11px]">Browse Categories</button>


                </div>
            </div>

            <div className="image  h-120 w-140  flex items-center">
                <img   className='h-100 w-120 rounded-[20px] ' src={heroImage}></img>

            </div>
            
            </div>    
    </>
}

function Section2(){
  
    console.log(API_URL);
    const {data,isLoading,error}=usePcontext();
    console.log(data);


    if(isLoading){
        const LoadData=[{},{},{},{}];
        return (
        <>
        <div>{LoadData.map(()=>{
            return <><Card/></>
        })}</div>
         </>)
    }if(error){
        return <>Error while Loading the page !!</>
    }

    return <>
    <div className="section2 w-full h-screen snap-start  flex flex-col">

       
        
        <div className="header flex flex-col  py-10 px-10">
          <div className="header-h1 text-[28px] font-[600]">
            Featured Products
          </div>
          <div className="sub-Details  flex justify-between">
          <div className="header-h2 text-[12px] text-zinc-400">
            Bestsellings chosen for build quality and everyday performance.
            
          </div>
          <div className=" text-[12px] font-[600]">
            <button className=" px-2 py-1 border bg-[#B3C7F1]/20  border-none rounded-[50px] flex gap-1 items-center">View all Products <ArrowRight size={13}/></button>
      
        </div>
        </div>
        </div>
        
        



        
        <div className="images h-60 w-full px-10 w-full flex overflow-x-auto gap-4 items-center hide-scrollbar">

           
            {data.map((ele)=>{
                return <> <Card image={ele.image} title={ele.category} price={ele.price} ratings={ele.rating.rate} count={ele.rating.count}  /> </>
            })}
       
        


        </div>

       



    </div>
    </>
}

function Card(props){
    console.log(props)

    return <>
    <div className="card">
        <div className="image h-62 w-48  shrink-0 border  border-[#F5F3F6]  rounded-[20px]">
                    <img className="h-40 w-48 rounded-t-[20px] object-cover bg-[#F5F3F6] border-0 " src={props.image}></img> 
            <div className="subdetails px-2 py-2 flex flex-col gap-1">

            <div className="dd text-[15px] font-[500]">
                {props.title}

            </div>
            <div className="ratings text-[9px] flex items-center ">
               <Star size={7} /> {props.ratings} ({props.count})
            </div>
            <div className="CartAndPrice  text-[13px] flex items-center justify-between border-t border-[#F5F3F6] py-1 ">
                <div className="price font-[500]">
                    ${props.price}


                </div>
                <div className="cart">
                    <ShoppingCart size={13} />


                </div>
                

            </div>


        </div>
        </div>
       
        
    </div>
    
    </>
}

function Section3(){
    return <>
    <div className="section3 w-full h-screen  snap-start ">
    



    </div>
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


function Footer(){


    return <>

    <div className="border  w-full  flex items-center border-[#F5F3F6]  justify-between py-10  px-10 ">
        <div className="section1 flex flex-col gap-2">
             <div className="icon flex  items-center gap-1  px-10">

            <Box  strokeWidth={3} size={20} className="bg-black  rounded-[5px] text-white px-1 "/>
           <h1 className="text-[15px] font-[500]"> ProductHub</h1>  
           
        </div>

        <div className="lines text-[12px] text-zinc-400">
            Curated hardware,lighting and daily essentials built for <br/>
            quiet reliability and timeless form.
        </div>


        </div>
        <div className="section2 flex flex-col gap-2">
            <div className="header1 text-[13px] font-[500]">
                Shop
            </div>
            <div className="sub-header1 flex flex-col text-[12px] text-zinc-400 gap-2">
                <span>Featured Products</span>
                <span>Audio & Tech</span>
                <span>Workspace</span>
                <span>EveryDay Carry</span>

            </div>

        </div>
        <div className="section3  flex flex-col gap-2">
              <div className="header2 text-[13px] font-[500]">
                Support
            </div>
            <div className="sub-header2  flex flex-col text-[12px] text-zinc-400 gap-2">
                  <span>Shipping & Returns</span>
                <span>Warranty</span>
                <span>Order Tracking</span>
               

                
            </div>

        </div>

           <div className="section4  flex flex-col gap-2">
              <div className="header3 text-[13px] font-[500]">
                Conpany
            </div>
            <div className="sub-header3  flex flex-col text-[12px] text-zinc-400 gap-2">
                  <span>About ProductHub</span>
                <span>Design Standards</span>
                <span>Contact</span>
               

                
            </div>

        </div>



    </div>
    <div className="sub-footer w-full px-10 py-3 flex justify-between mb-4">
        <div className="deatail1 flex gap-1 text-[11px]  items-center text-zinc-400"> 
            <CircleLetterC  size={9}/>2026 ProductHub Inc.All rights reserved.

        </div>
        <div className="detail2 flex text-[11px] text-zinc-400 ">
            <Link>Privacy Policy</Link>
            <Link>Terms of Service</Link>
        </div>
    </div>
    
    
    </>
}





function Home() {



  return (
   <>  
   <BrowserRouter>
   <PRcontext> 
     <Main/>
       </PRcontext>
       
   </BrowserRouter>
   </>
  )
}

export default Home