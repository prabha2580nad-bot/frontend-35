import React,{useState,useEffect} from 'react'
import { useParams } from 'react-router-dom'
import axios from 'axios'

export default function EditDoctor() {
        const[name,setName] = useState("")
        const[salary,setSalary]=useState("")
        const[gender,setGender]=useState("")
        const[age,setAge]=useState("")
        const[specialization,setSpecialization]=useState("")

       

    const {id} = useParams()
    useEffect(()=>{
        loadDoctors()
    },[])

    

    function loadDoctors(){
        axios.get(`https://doc-back.onrender.com/doctors/${id}`)
        .then((res)=>{
            console.log(res.data);
            setName(res.data.name)
            setSalary(res.data.salary)
            setGender(res.data.gender)
            setAge(res.data.age)
            setSpecialization(res.data.specialization)
        })
        .catch((error)=>{
            console.log(error)
        })
    }

    function handleSubmit(e){
        e.preventDefault()
        axios.put(`https://doc-back.onrender.com/doctors/${id}`,
        {
            name,
            salary,
            gender,
            age,
            specialization
        })
        .then((res)=>{
            console.log(res.data)
            alert("updated successfully...")
            setName("")
            setSalary("")
            setGender("")
            setAge("")
            setSpecialization("")
        })
    }

  return (
    <div>
      <h1>Update Doctor</h1>

    
      <form action="" onSubmit={handleSubmit}>
        <input type="text" 
        placeholder='enter your name'
        value={name}
        // onChange={handleName}
        onChange={(e)=>setName(e.target.value)}
        name='name'
        />
        <br />
        <input type="text" 
        placeholder='enter your salary'
        value={salary}
        onChange={(e)=>setSalary(e.target.value)}
        name='salary'
        />
        <br />
        <select name="gender" 
        value={gender} onChange={(e)=>setGender(e.target.value)}>
            <option value="">Enter your gender</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
        </select>
        <br />
        <input type="number" 
        placeholder='enter your age'
        value={age}
        onChange={(e)=>setAge(e.target.value)}
        name='age'
        />
        <br />
        <input type="text" 
        placeholder='enter your specialization'
        value={specialization}
        onChange={(e)=>setSpecialization(e.target.value)}
        name='specialization'
        />
        <br />
        <button>Update Doctor</button>
      </form>
    </div>
  )
}