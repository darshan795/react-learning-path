import React from 'react'
import {QueryClient,QueryClientProvider,useQuery} from "@tanstack/react-query";
import axios from "axios";


import {useState,useEffect,createContext,useContext} from "react";
import {ArrowRight} from "lucide-react";

const Pcontext=createContext();//creating the context 
const API_URL = import.meta.env.VITE_API_URL;// taking the api from the env variables
const queryClient=new QueryClient(); //  this is the query Client

async  function Fetching(){
    try{
    const response=await axios(API_URL);
    const data=response.data;
    return data;
    }catch(err){
        throw err;
    }
}

///we can use the it in a single   component - useQuery()- must execute  inside  a component that is already  wrapped  by 
//QueryClientProvider 


function ProductContext({children}){

   
    
const result=useQuery({
    queryKey:["products"],//here  react expects an array rather than fucking !!! rather  than string

    queryFn:Fetching,
})

const {data,isLoading,error}=result;




        return <>
        
      
            <Pcontext.Provider value={{data,isLoading,error}}>
                {children}

            </Pcontext.Provider>


        </>
    
}

function PRcontext({children}){

    return <>
    <QueryClientProvider  client={queryClient}>
        <ProductContext>
            {children}
        </ProductContext>
 </QueryClientProvider>
    
    </>
}

export default PRcontext;

const usePcontext=()=>{

        return  useContext(Pcontext)
}
export {usePcontext,Pcontext};