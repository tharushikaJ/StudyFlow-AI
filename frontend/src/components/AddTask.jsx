import {useState} from "react";
import API from "../api/axios";


function AddTask({refresh}){


const [task,setTask]=useState({

title:"",
description:"",
deadline:"",
priority:"Medium"

});



const handleChange=(e)=>{

setTask({

...task,

[e.target.name]:e.target.value

});

};



const addTask=async()=>{


await API.post("/tasks",{

...task,

user_id:1

});


alert("Task Added");


refresh();


};



return(

<div>


<h2>
Add New Task
</h2>


<input
name="title"
placeholder="Task title"
onChange={handleChange}
/>


<input
name="description"
placeholder="Description"
onChange={handleChange}
/>


<input
type="date"
name="deadline"
onChange={handleChange}
/>


<select
name="priority"
onChange={handleChange}
>

<option>
High
</option>

<option>
Medium
</option>

<option>
Low
</option>

</select>



<button onClick={addTask}>
Add Task
</button>



</div>


);


}


export default AddTask;