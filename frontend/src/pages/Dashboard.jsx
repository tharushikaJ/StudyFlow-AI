import { useEffect, useState } from "react";
import API from "../api/axios";
import AddTask from "../components/AddTask";
import StudyPlan from "../components/StudyPlan";
import { useAuth } from "../context/AuthContext";
import ChatBot from "../components/ChatBot";
import "./Dashboard.css";

function Dashboard() {

  const [tasks, setTasks] = useState([]);
  const [showStressTest, setShowStressTest] = useState(false);

  const { token } = useAuth();

  // Decode JWT
  const parseJwt = (jwt) => {

    if (!jwt) return {};

    try {

      return JSON.parse(
        atob(jwt.split(".")[1])
      );

    } catch {

      return {};

    }

  };

  const profile = parseJwt(token);

  const userId = profile.id || 1;


  // Fetch tasks
  const fetchTasks = async () => {

    try {

      const response = await API.get(
        `/tasks/${userId}`
      );

      setTasks(response.data);

    } catch (error) {

      console.log(error);

    }

  };


  // Fetch tasks when dashboard loads
  useEffect(() => {

    fetchTasks();

  }, [userId]);


  // Handle hash navigation
  useEffect(() => {

    const handleScroll = () => {

      const section =
        window.location.hash.substring(1);

      if (section) {

        setTimeout(() => {

          const element =
            document.getElementById(section);

          if (element) {

            element.scrollIntoView({
              behavior: "smooth",
              block: "start"
            });

          }

        }, 200);

      }

    };

    handleScroll();

    window.addEventListener(
      "hashchange",
      handleScroll
    );

    return () => {

      window.removeEventListener(
        "hashchange",
        handleScroll
      );

    };

  }, []);


  return (

    <div className="main-content">


      {/* =========================================
          STRESS ASSESSMENT BUTTON
          ========================================= */}

      <div className="stress-button-wrapper">

        <button
          className="stress-circle-button"
          onClick={() => setShowStressTest(true)}
          aria-label="Open stress assessment"
        >

          🧠

        </button>


        {/* Hover Tooltip */}

        <div className="stress-tooltip">

          <strong>
            Are you stressed?
          </strong>

          <span>
            Let's find out →
          </span>

        </div>

      </div>


      {/* =========================================
          WELCOME SECTION
          ========================================= */}

      <div className="card">

        <h1>

          Welcome back
          {profile.email
            ? `, ${profile.email}`
            : "!"
          }

        </h1>

        <p>

          Here is your task window.
          Add tasks and generate a personalized study plan.

        </p>

      </div>


      {/* =========================================
          ADD TASK SECTION
          ========================================= */}

      <div id="add-task">

        <AddTask
          refresh={fetchTasks}
        />

      </div>


      {/* =========================================
          UPCOMING TASKS
          ========================================= */}

      <div className="card">

        <h2>
          Upcoming Tasks
        </h2>


        {
          tasks.length === 0

            ?

            (

              <p>
                No tasks yet. Add one to get started.
              </p>

            )

            :

            (

              tasks.map((task) => (

                <div
                  key={task.id}
                  className="card task-card"
                >

                  <h3>
                    {task.title}
                  </h3>


                  <p>
                    Deadline: {task.deadline}
                  </p>


                  <p>
                    Priority: {task.priority}
                  </p>


                  <p>

                    Description:{" "}

                    {
                      task.description ||
                      "No description provided"
                    }

                  </p>

                </div>

              ))

            )
        }

      </div>


      {/* =========================================
          AI GENERATED STUDY PLAN
          ========================================= */}

      <div id="studyplan">

        <StudyPlan
          tasks={tasks}
        />

      </div>


      {/* =========================================
          AI CHATBOT
          ========================================= */}

      <ChatBot />


      {/* =========================================
          STRESS TEST MODAL
          ========================================= */}

      {
        showStressTest && (

          <div className="stress-modal-overlay">

            <div className="stress-modal">


              {/* Modal Header */}

              <div className="stress-modal-header">

                <div>

                  <h2>
                    🧠 Student Stress Assessment
                  </h2>

                  <p>
                    Let's check your current stress level.
                  </p>

                </div>


                <button
                  className="stress-close-button"
                  onClick={() => setShowStressTest(false)}
                  aria-label="Close stress assessment"
                >
                  ✕
                </button>

              </div>


              {/* Streamlit */}

              <div className="stress-iframe-container">

                <iframe
                  src="http://localhost:8501"
                  title="Student Stress Prediction"
                  className="stress-iframe"
                />

              </div>

            </div>

          </div>

        )

      }


    </div>

  );

}

export default Dashboard;