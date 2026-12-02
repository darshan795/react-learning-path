import React from 'react'

import {useState,useEffect} from "react";









/*
======================== DAY 6: TANSTACK QUERY (useQuery) ========================

1. useQuery:
   - Used to fetch, cache, and manage server data.
   - Handles loading, success, and error states.

2. queryKey:
   - A unique key used to identify and cache a query.
   - Example: ["users"]

3. queryFn:
   - The function responsible for fetching data.
   - TanStack Query calls this function automatically.

4. Important properties returned by useQuery:
   - data      -> Stores the fetched data.
   - isLoading -> Indicates initial loading state.
   - error     -> Stores error information if the request fails.

5. Fetching data using Fetch API:
   - fetch(url) sends an HTTP request.
   - response.ok checks whether the HTTP response was successful.
   - response.json() converts JSON into JavaScript data.
   - return sends the fetched data to TanStack Query.

6. Fetching data using Axios:
   - axios.get(url) sends a GET request.
   - response.data contains the response body.
   - Axios automatically throws errors for HTTP error status codes.

7. Error handling:
   - try     -> Contains code that might cause an error.
   - catch    -> Handles the error if one occurs.
   - throw    -> Re-throws the error so TanStack Query can detect it.

8. Conditional rendering:
   - Check isLoading before rendering data.
   - Check error to display an error message.
   - Render data only when it is available.

9. Rendering fetched data:
   - map() is used to iterate over fetched arrays.
   - key is required to uniquely identify rendered list elements.

10. Fetch vs Axios:
    - Fetch is built into JavaScript.
    - Axios is an external library.
    - Fetch requires response.json().
    - Axios uses response.data.
    - Fetch requires manual response.ok checking.
    - Axios automatically rejects HTTP error status codes.

KEY TAKEAWAY:
TanStack Query manages the fetching state, caching, and server data.
Fetch or Axios is responsible for making the actual HTTP request.

===============================================================================
*/












//Api integration 
//application programming interface 
// allows two application  to communicate with each other 
//React frontend -> customer 
//api-waiter 
//backend-> kitchen

// Method	Purpose	Example
// GET	Retrieve data	Get all products
// POST	Create new data	Add a new product
// PUT	Replace existing data	Replace entire user profile
// PATCH	Update specific data	Change only username
// DELETE	Delete data	Delete a product

//we use fetch to   send request to a server a dn receive  responses

//there are  cycles to  fetch data through api from the server that are
// fetch("api linke") = this sends the  request 
//.then(response => response.json())// here we  get  the  response sent by the server 
// then we convert  the response to  the  json format that is response.json()
//.then(data)=> we  get the data from  the  response.json part
//.catch() catches the error that has been  produced  during this data fetching process

// fetch returns  a promise and so we use the .then() for it to handle it 

//Loading and error states  
// when  fetching Data form  an api , 3 situations  can occur
//Loading - Data is currently being fetched
//Success-Data was fetched successfully
//Error=something went wrong

//Loading this.state.first


//Loading and error states are simply ways to tell the user what's happening while your app fetches data.


//the next topic is  Axios //
//axios is a third party javascript  library used to send http requests to server  and receive  responses

//axios automatically parses the json provided by the process //
//

// Benefit          	Fetch	                        Axios
// JSON       parsing	Manual response.json()	               Automatic
// HTTP       error handling	Doesn't reject on 404 or 500	Rejects on non-2xx responses
// Sending    JSON	 Manually configure headers/body	Easier configuration
// Request     timeout	Requires additional handling	Built-in timeout option
// Interceptors        	Not built-in	Built-in
// Global          configuration	Manual setup	axios.create()
// Request     cancellation   AbortController	Supports cancellation using AbortController


//TanStack Query 
//  Query  is a libary that helps us fetch ,manage,cahche  and update the server  data in reAct applications
//with Fetch or Axios we manually  manage:
//Loading state 
//Error  state
//Data STate 
// Refetching data
//caching Data
//Tanstack Query simplifies  much of this 



import {QueryClient,QueryClientProvider,useQuery} from "@tanstack/react-query";
import axios from "axios";

const queryClient=new QueryClient();



function BasicTrial(){
     
    //this is the  game we have play mother fucker !!!
    const [data,setData]=useState([]);
    const [loading,setLoading]=useState(true);
    const [error,setError]=useState("");


    useEffect(()=>{

        async function fetchData(){
        try{
               const response=await fetch("https://jsonplaceholder.typicode.com/users");
               if(!response.ok){
                throw new Error("failed to fetch the users");
               }
               const data1=await response.json();
               console.log(data1);
               setData(data1);
               console.log(data)


        }  catch(err){
            // 
            // console.log("there is some problem while fetching data from the api")
            setError(err);
        }finally{
            setLoading(false);
        }
    }
        fetchData();     
    },  [])
    if(loading)return<>Loading users....</>
    if(error) return <><h2>{error}</h2></>
    return <> 
    {data.map((ele)=>{
        return <h1>{ele.name}</h1>
    })}
    
    
    </>

}

// The useQuery function expects us to provide configuration in the form of an object.

// That object contains instructions telling React Query what to do.


//what should be the   query Should be identidfied as ?
// that is queryKey:["users"]
//queryFn  how should  we fetch the data?
//queryFn:async ()=>{  }
//it returns an object which includes data isLoading error 
    function Tanstack(){
   async function FetchUsers(){
    try{
        const response=await axios.get("https://jsonplaceholder.typicode.com/users");
        const data=response.data;
        return data;
    }catch(err){
        console.log("errors incoming !!!");
        throw err;
        
    }

    }
    const result=useQuery({
        queryKey:["users"],
        queryFn:FetchUsers,
    });
    const {data,isLoading,error}=result;


    if(isLoading){
        return <>Loading....</>
    }
    
    if(error){
        return <>error   while fetching  the data !</>
    }
    return <>
           {data.map((ele)=>{
            return <h1>{ele.name}</h1>
           })}
</>
}

function Api() {
  return (

    <QueryClientProvider client={queryClient}>
        <Tanstack/>
    </QueryClientProvider>
    
  )
}

export default Api;