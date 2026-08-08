import {useState} from "react";
import API from "../api/axios";
import "./StudyPlan.css";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";


function StudyPlan({tasks}){


const [aiPlan,setAiPlan]=useState("");
const [loading,setLoading]=useState(false);

const [showAIPlan,setShowAIPlan]=useState(false);



// ===============================
// TASK COMPLETION
// ===============================

const [completedIds,setCompletedIds]=useState(

JSON.parse(
localStorage.getItem("completedTasks") || "[]"
)
.map(task=>task.id)

);



const [message,setMessage]=useState("");




// ===============================
// AI CHECKLIST
// ===============================

const [checkItems,setCheckItems]=useState(

JSON.parse(
localStorage.getItem("aiChecklist") || "[]"
)

);



// ===============================
// NOTIFICATIONS
// ===============================

const [notifications,setNotifications]=useState(

JSON.parse(
localStorage.getItem("studyNotifications")) || []

);



const [showNotification,setShowNotification]=useState(false);

const [showBell,setShowBell]=useState(false);





// ===============================
// EXTRACT AI CHECKLIST
// ===============================


const extractChecklist=(text)=>{


const scheduleSection = text

.split("## 📖 Recommended Study Plan")[1]

?.split("## 💡 Smart Study Techniques")[0];



if(!scheduleSection){

setCheckItems([]);

return;

}



const items=scheduleSection

.split("\n")

.filter(line=>line.includes("[ ]"))

.map((line,index)=>({

id:index,

text:
line
.replace("- [ ]","")
.replace("[ ]","")
.trim(),

completed:false

}));




// remove duplicates

const uniqueItems=[

...new Map(

items.map(item=>[

item.text,

item

])

).values()

];



setCheckItems(uniqueItems);



localStorage.setItem(

"aiChecklist",

JSON.stringify(uniqueItems)

);



};






// ===============================
// CREATE NOTIFICATION
// ===============================


const createNotification=()=>{


const todayTasks=checkItems.slice(0,4);



const notification={


id:Date.now(),


title:"📚 Today's Study Plan",


message:

todayTasks.map(

item=>item.text

),


date:

new Date().toLocaleDateString()


};




const updated=[

notification,

...notifications

];



setNotifications(updated);



localStorage.setItem(

"studyNotifications",

JSON.stringify(updated)

);



setShowNotification(true);



};





// ===============================
// GENERATE AI PLAN
// ===============================


const generateAIPlan=async()=>{


try{


setLoading(true);



const response=

await API.post(

"/ai/generate",

{

tasks

}

);



const plan=response.data.plan;



setAiPlan(plan);



extractChecklist(plan);



setShowAIPlan(true);




createNotification();



}


catch(error){

console.log(error);

alert(
"Failed generating AI plan"
);

}



finally{


setLoading(false);


}


};





// ===============================
// CHECKBOX TOGGLE
// ===============================


const toggleChecklist=(id)=>{


const updated=checkItems.map(item=>


item.id===id

?

{

...item,

completed:!item.completed

}

:

item


);



setCheckItems(updated);



localStorage.setItem(

"aiChecklist",

JSON.stringify(updated)

);



};





// ===============================
// COMPLETE TASK
// ===============================


const completeTask=(task)=>{


const completedTasks=

JSON.parse(

localStorage.getItem("completedTasks")

) || [];



const alreadyCompleted=

completedTasks.some(

item=>item.id===task.id

);



if(alreadyCompleted){


setMessage(

`✅ "${task.title}" is already completed!`

);


return;


}




const updatedTasks=[

...completedTasks,

task

];



localStorage.setItem(

"completedTasks",

JSON.stringify(updatedTasks)

);



setCompletedIds([

...completedIds,

task.id

]);



setMessage(

`🎉 Great job! You completed "${task.title}".`

);



};return(


<div className="card">



<h2>
📚 AI Personalized Study Plan
</h2>





<button

onClick={generateAIPlan}

>

🤖 Generate Study Strategy

</button>




<button

className="bell-button"

onClick={()=>setShowBell(!showBell)}

>

🔔

</button>





{
loading &&

<p>

🤖 AI is analyzing workload, deadlines and priorities...

</p>

}







{/* AI PLAN */}


{
showAIPlan && aiPlan &&


<div className="ai-result">


<ReactMarkdown

remarkPlugins={[remarkGfm]}

>

{aiPlan}

</ReactMarkdown>


</div>


}








{/* STUDY PROGRESS CHECKLIST */}



{
showAIPlan && checkItems.length>0 &&


<div className="ai-checklist">


<h2>

✅ Study Progress

</h2>



{

checkItems.map(item=>(


<div

className="check-item"

key={item.id}

>



<input

className="big-checkbox"

type="checkbox"

checked={item.completed}

onChange={()=>toggleChecklist(item.id)}

 />




<span

className={

item.completed

?

"completed-check"

:

""

}

>

{item.text}

</span>




</div>


))


}



</div>


}









{/* POPUP NOTIFICATION */}



{

showNotification && notifications.length>0 &&


<div className="notification-popup">


<h3>

🔔 Study Reminder

</h3>



<p>

Today's Recommended Tasks:

</p>



<ul>


{

notifications[0]?.message.map(

(item,index)=>(


<li key={index}>

☐ {item}

</li>


)

)


}


</ul>




<button

onClick={()=>setShowNotification(false)}

>

Close

</button>




</div>


}









{/* NOTIFICATION HISTORY */}



{

showBell &&


<div className="notification-history">


<h3>

🔔 Notifications

</h3>



{


notifications.length===0

?


<p>

No notifications yet.

</p>



:


notifications.map(note=>(


<div

className="notification-card"

key={note.id}

>



<h4>

{note.title}

</h4>



<p>

{note.date}

</p>




<ul>


{

note.message.map(

(task,index)=>(


<li key={index}>

{task}

</li>


)

)


}


</ul>




</div>


))


}



</div>


}









<hr/>





<h2>

📝 Your Tasks

</h2>







{

tasks.length===0


?


<p>

Add tasks first.

</p>



:


tasks.map(task=>(


<div

className="glass-card"

key={task.id}

>




<h3>

<u>

{task.title}

</u>

</h3>





<p>

📅 <b>Deadline:</b>

<br/>

{task.deadline}

</p>





<p>

⏳ <b>Estimated Time:</b>

<br/>


{

task.estimatedTime ||

"Not specified"

}


</p>






<p>

🔥 <b>Priority:</b>

<br/>

{task.priority}

</p>






<p>

📝 <b>Description:</b>

<br/>


{

task.description ||

"No description provided"

}


</p>







{

completedIds.includes(task.id)



?


<p className="completed-label">

✅ Completed

</p>



:


<button

onClick={()=>completeTask(task)}

>

✅ Task Completed

</button>


}



</div>


))


}








{

message &&


<div className="success-message">


{message}


</div>


}






</div>


);


}


export default StudyPlan;