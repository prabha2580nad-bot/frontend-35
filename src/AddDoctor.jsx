import React from 'react'
import { useState } from 'react'
import axios from 'axios'

export default function AddDoctor() {

    const[name,setName]=useState("");
    const[salary,setSalary]=useState("");
    const[gender,setGender]=useState("");
    const[age,setAge]=useState("");
    const[specialization,setSpecialization]=useState("");
    // function handleName(){
    //     setName(e.target.value)
    // }    
    function handleSubmit(e) {
        e.preventDefault()
        const newDoctor ={
            name : name,
            salary : salary,
            gender : gender,
            age : age,
            specialization : specialization
        }  
        const response=axios.post("https://doc-back.onrender.com/doctors",newDoctor)
        response.then((res)=>{
            console.log(res.data);
        }).catch((err)=>{
            alert("Doctor added Successfully")
        })
    }

  return (
    <div>
        <h1>Register Doctor</h1>
        <form onSubmit={handleSubmit}>
            <input type="text"
             placeholder='Name' 
             value={name}
             onChange={(e)=>setName(e.target.value)}
           
                />
           
            <input type="text"
             placeholder='Salary' 
             value={salary}
             onChange={(e)=>setSalary(e.target.value)}
                />

            
           <select value={gender} onChange={(e)=>setGender(e.target.value)}>
                <option value="">Select Gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
            </select>

            <input type="text"
             placeholder='Age' 
             value={age}
             onChange={(e)=>setAge(e.target.value)}
             />

           
            <input type="text"
             placeholder='Specialization' 
             value={specialization}
             onChange={(e)=>setSpecialization(e.target.value)}
             />

            <button >Submit</button>

             </form>
             
             
            
        
    </div>
  )
}
