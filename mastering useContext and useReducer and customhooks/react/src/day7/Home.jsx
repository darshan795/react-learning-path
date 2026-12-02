import React from 'react'

import {QueryClient,QueryClientProvider,useQuery}  from "@tanstack/react-query";
import axios from "axios";

import "../App.css";
//using useContext for passing data  via behenchod the  props and mother Fucker !!!

import { useContext,createContext } from 'react';

const userContext=createContext();





    const queryClient=new QueryClient();



function Home() {
  return (


        <>
        <div className="userhandle w-full  text-[#D3E4FE]  px-4 py-3 bg-[#1B2B3F]  hide-scrollbar  overflow-y-auto"   >
            <QueryClientProvider  client={queryClient}>

                <UserFetch/>
            </QueryClientProvider>



        </div>
       
        
        </>
  )
}


function UserFetch(){

    async function Fetching(){
            try{
                const response=await axios.get("https://jsonplaceholder.typicode.com/users");
                const data=response.data;
                return data;
            }catch(err){
                console.log(err);
                throw err;
            }
    }


    const result=useQuery({
        queryKey:["users"],
        queryFn:Fetching,
    })
    const {data,isLoading,error}=result;


    if(isLoading){
        return <>Loading</>
    } 
    if(error){
        return <> Error while fetching the data !!</>
    }

     
    return (<>
        <div className="users">
        <userContext.Provider value={data}>

          <Cards/>
        </userContext.Provider>

        </div>
        
    </>)
}




function Cards(){

    const data=useContext(userContext);
    // console.log(data);



    return <>

    <div className="Cards grid grid-cols-3 gap-4 w-200  py-2 px-2">

    {data.map((ele)=>{

        return <Card name={ele.name} email={ele.email}  phone={ele.phone} website={ele.webiste} />



    })}

    </div>


        
    
    </>
}

function Card({name,email,website,phone}){

    return <>

    <div className="card border  border-[#424754]   text-[#D3E4FE]   w-40 flex  flex-col items-center px-5 py-4 rounded-[10px] gap-2">

            <div className="name  ">
               Name: {name}

            </div>
            <div className="details">
                 <div className="email text-[12px]">
                Email: {email}


            </div>

            <div className="number text-[12px]">
               Number: {phone}

            </div>
            <div className="website text-[12px]">
               Webiste: {website}

            </div>


            </div>
           

        </div>
    
    </>
}



export default Home