import React from 'react'
import {useForm } from  "react-hook-form";

function RegistrationForm(){
//now  the game is for  REact hook forms  that are 

    const {register,handleSubmit,reset,formState:{errors}}=useForm();
    const submit=(data)=>{
        console.log(data);
        
    }




    return (
        <>
<div className="form">
        <form  onSubmit={handleSubmit(submit)} className="forms flex flex-col gap-4  px-10 py-10">

        <input   {...register("name",
        
        {required:"name is required",
            
            minLength:{
            value:3,
            message:"the  name size should be greater than 3"

        },
        maxLength:{
            value:15,
            message:"the value should be less than 15"

        }
        
        })}    className="px-2  w-60 border  text-zinc-400  rounded-[20px] py-2 " placeholder="Enter the name"/>

       <div className="  px-4 text-[14px] text-red-400">{errors.name && errors.name.message}</div>
        
        <input   {...register("email",{
            required:"Email is required!!!",
             pattern: {
            value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
            message: "Invalid email address"
    }
        })}  className="px-2  w-60 border  text-zinc-400  rounded-[20px] py-2 " placeholder="Enter the email"/>
        <div className="  px-4 text-[14px] text-red-400">{errors.email && errors.email.message}</div>
        <input  {...register("password",{
            required:"password is required",
            minLength:{
                value:8,
                message:"The size of the Password should be greater than 8"
            },
            validation:{
                hasNumber:(value)=>{
                    return /\d/.test(value) || "password  must have a number";
                },
                hasUpper:(value)=>{
                    return /[A-Z]/.test(value)  || "password must have a uppercase  letter"          
                },
                hasSpecial:(value)=>{
                    return /[^a-zA-Z0-9]/.test(value) || "password must contain a special characterS!!"

                }
            }
        })}   className="px-2  w-60 border  text-zinc-400  rounded-[20px] py-2 " placeholder="Enter the password"/>
<div className="  px-4 text-[14px] text-red-400">{errors.password && errors.password.message}</div>
      


        <label>
            <input {...register("check")} className='flex ' type="checkbox"/>
            do you  agree on the terms and conditions or not !!! 

        </label>

        <label>
            <input  {...register("accept")}  value="yes" className="flex" type="radio" />yes

        </label>

         <label>
            <input  {...register("accept")}   value="no" className="flex" type="radio" />No

        </label>

        <label>
            <select {...register("country")} className="px-2"> 
                
                <option value="">Select Country</option>
               <option value="USA">Usa</option>
                <option value="Canada">Canada </option>
                <option value="Australia">Australia</option>
            </select>

            Select your  country!!
        </label>

        <button type="submit" className="px-2 py-1 bg-blue-400 rounded-[20px] w-20">Submit</button>
        <button  onClick={()=>{reset()}} className="px-2 py-1 bg-blue-400 rounded-[20px] w-20">Clear</button>


        </form>
    </div>        
        </>

    )

}




export default RegistrationForm;
