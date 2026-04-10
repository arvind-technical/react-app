import logo from './logo.svg';
import './App.css';
import { useEffect, useState } from 'react';
import axios from 'axios';

function App() {
const [students,setStudents]=useState([]);
const [form,setForm]=useState({
  name:'',
  age:'',
  course:''
});


const handleChange=(e)=>{
  setForm({
    ...form,[e.target.name]:e.target.value
  });
}

const handleSubmit=(e)=>{
  e.preventDefault();

  const newStudent={
    id:Date.now(),
    name:form.name,
    age:form.age,
    course:form.course
  };

  setStudents([...students,newStudent]);
  setForm({
    name:'',
    age:'',
    course:''
  });
};

return(
  <div style={{padding:"20px"}}>
    <h2>Student POST data only</h2>
<form onSubmit={handleSubmit}>
  <input type='text' name='name' placeholder='Enter name' value={form.name} onChange={handleChange}/>
  <input type='number' name='age' placeholder='Enter age' value={form.age} onChange={handleChange}/>
  
  <input type='text' name='course' placeholder='Enter course' value={form.course} onChange={handleChange}/>
  
  <button type='submit'>Add Student</button>


</form>

<h3 style={{color:"red"}}> Show the student list</h3>

<ul>
  {students.map(student=>(
    <li key={student.id}>
      {student.name} | {student.course}
    </li>
  ))}
</ul>
  </div>
)

}
export default App;
