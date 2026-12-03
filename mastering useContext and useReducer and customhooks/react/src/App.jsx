  import React from 'react'
  

  import { createContext ,useContext,useState} from 'react'
  import ThemeSwitcher from './components/Exercise2';
  import Exercise3 from './components/Exercise3';
  import Cart from './components/Exercise4';
  import Exercise5 from './components/Exercise5';
  
  import { BrowserRouter,Routes,Route } from 'react-router';
  import Routers from './routers/routers';

  import Exercise7 from './components/Exercise7';
  import Signup from './components/Exercise8';

  import Exercise9 from './components/Exercise9';
  
  import Exercise10 from './components/Exercise10';
  import Api from './api-integration/file1';

  import DashBoard from './day7/file1';
  import Home from "./day8/Home"
  const userContext=createContext();


  function App() {

    const [username,setUsername]=useState("Darshan");
    
    const data=[
      {
        name:"death in hand",
        id:12,
        designs:"nothing in  need"
      }
    ]


    return (

     <>
    <Home/>
     </>

    
    )
  }


  function Navbar(){

    //using the data using the useContext;

    const {username}=useContext(userContext);




    return (<>
      <h1>  hello mother  fucker  here is the  key to success  mother fucker this is navbar  bastartd</h1>

      <h1>{username}</h1>


    
    </>)
  }

  function Child(){

  const {data}=useContext(userContext);

    return <>
    <h1> hello  mother fucker this is the case  that we have to face it mother fucker !!</h1>

    {data.map((ele)=>{
      return <h1>{ele.name}</h1>
    })}

    </>
    //now it is  working mother fucker

  }
  export default App
  //this is the case we  have to follow motherfucker!!!
