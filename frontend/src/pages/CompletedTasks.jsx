import "./CompletedTasks.css";


function CompletedTasks() {


  const completedTasks =
    JSON.parse(
      localStorage.getItem("completedTasks")
    ) || [];



  return (

    <div className="main-content">


      <div className="glass-card">


        <h1>
          🎉 Completed Tasks
        </h1>


        <p>
          Amazing progress!
          Keep building your study consistency.
        </p>




        {
          completedTasks.length === 0


          ?

          (

            <p>
              No completed tasks yet.
              Start completing your study goals 🚀
            </p>

          )


          :


          completedTasks.map(task => (


            <div
              className="completed-task"
              key={task.id}
            >


              <h3>
                ✅ {task.title}
              </h3>


              <p>
                🎓 You successfully completed this task!
              </p>


              <p>
                Keep going. Every small achievement
                moves you closer to your goals 💜
              </p>


            </div>


          ))

        }



      </div>


    </div>

  );


}


export default CompletedTasks;