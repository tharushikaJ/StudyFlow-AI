import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import "./Home.css";

function Home() {
  const location = useLocation();

  useEffect(() => {
    const id = location.hash.replace("#", "");

    if (id) {
      setTimeout(() => {
        const section = document.getElementById(id);

        if (section) {
          section.scrollIntoView({
            behavior: "smooth",
          });
        }
      }, 100);
    }
  }, [location]);

  return (
    <div className="home">

      {/* =====================================================
          ANIMATED PURPLE BACKGROUND
          ===================================================== */}

      <div className="animated-background">

  <div className="purple-blob blob-1"></div>
  <div className="purple-blob blob-2"></div>
  <div className="purple-blob blob-3"></div>
  <div className="purple-blob blob-4"></div>
  <div className="purple-blob blob-5"></div>
  <div className="purple-blob blob-6"></div>
<div className="purple-blob blob-7"></div>

</div>


      {/* =====================================================
          HERO SECTION
          ===================================================== */}

      <section id="home" className="hero">
        <div className="hero-content">

          <h1>StudyFlow AI</h1>

          <p>
            Smarter studying starts here. Organize assignments, generate
            AI-powered study plans, and never miss a deadline.
          </p>

          <div className="hero-buttons">
            <Link to="/register">
              <button className="primary-btn">
                Get Started
              </button>
            </Link>
          </div>

        </div>
      </section>


      {/* =====================================================
          ABOUT US
          ===================================================== */}

      <section id="about" className="about">

        <h2>About StudyFlow AI</h2>

        <p>
          Student life can become overwhelming when assignments, quizzes,
          exams, projects, and deadlines start piling up. Heavy workloads
          can make it difficult to know what to study first, how much time
          to spend, or when you need to slow down.
        </p>

        <p>
          <strong>StudyFlow AI</strong> is an intelligent academic assistant
          built to help students understand, organize, and manage their
          study life. Using Machine Learning, AI reasoning, and an
          intelligent chatbot, StudyFlow AI turns your academic workload
          into a more manageable and personalized experience.
        </p>

        <p>
          Our system doesn't just help you create a study plan. It can
          analyze your workload, predict your stress level, provide
          personalized study guidance, and keep you informed about your
          study load day by day.
        </p>

        <p>
          <strong>Feeling overwhelmed? Let StudyFlow AI help.</strong> You
          are not managing everything alone. Talk with our AI chatbot,
          understand your workload, receive personalized guidance, and
          take control of your study journey.
        </p>


        {/* Mission & Vision */}

        <div className="mission-container">

          <div className="glass-card">
            <h3>🎯 Our Mission</h3>

            <p>
              To empower students with intelligent AI tools that understand
              their academic workload, predict potential stress, generate
              personalized study plans, and provide continuous support
              throughout their learning journey.
            </p>
          </div>


          <div className="glass-card">
            <h3>🚀 Our Vision</h3>

            <p>
              To create a smarter and more supportive education ecosystem
              where every student can receive personalized AI guidance,
              manage academic pressure, build healthier study habits, and
              achieve better learning outcomes.
            </p>
          </div>

        </div>

      </section>


      {/* =====================================================
          SERVICES
          ===================================================== */}

      <section id="services" className="services">

        <h2>Our Services</h2>

        <div className="service-grid">

          {/* 1 */}
          <div className="glass-card">

            <h3>🧠 AI Stress Prediction</h3>

            <p>
              StudyFlow AI uses Machine Learning to analyze your academic
              workload and predict your current stress level. Understand
              when your workload may be becoming overwhelming and receive
              guidance to help you manage it.
            </p>

            <strong>
              Know your stress level. Understand your workload. Let us help.
            </strong>

          </div>


          {/* 2 */}
          <div className="glass-card">

            <h3>🤖 AI Student Support Chatbot</h3>

            <p>
              Feeling stressed, confused, or unsure about what to study next?
              Talk with our AI chatbot. Get personalized academic guidance,
              discuss your study concerns, and receive helpful suggestions
              whenever you need support.
            </p>

            <strong>
              Talk with our bot. Take a breath. You are not alone.
            </strong>

          </div>


          {/* 3 */}
          <div className="glass-card">

            <h3>📕 AI Reasoning Study Planner</h3>

            <p>
              Create personalized study plans using AI reasoning. StudyFlow AI
              considers your deadlines, priorities, workload, and available
              time to help determine what you should study and when.
            </p>

            <strong>
              Less guessing. Smarter planning. Better preparation.
            </strong>

          </div>


          {/* 4 */}
          <div className="glass-card">

            <h3>🔔 Daily Study-Load Notifications</h3>

            <p>
              Stay informed about your academic workload day by day. Receive
              notifications about upcoming deadlines, study tasks, and changes
              in your workload so you can stay prepared instead of rushing at
              the last minute.
            </p>

          </div>


          {/* 5 */}
          <div className="glass-card">

            <h3>📝 Academic Task Management</h3>

            <p>
              Keep assignments, quizzes, exams, projects, and other academic
              tasks organized in one place. Track what is completed, what is
              upcoming, and what needs your attention.
            </p>

          </div>


          {/* 6 */}
          <div className="glass-card">

            <h3>🎯 Intelligent Prioritization</h3>

            <p>
              StudyFlow AI helps identify which academic tasks deserve your
              attention first by considering deadlines, workload, and priority.
              Spend your time where it matters most.
            </p>

          </div>


          {/* 7 */}
          <div className="glass-card">

            <h3>📊 Workload Analysis</h3>

            <p>
              Understand how your assignments, exams, projects, and deadlines
              contribute to your overall academic workload.
            </p>

          </div>


          {/* 8 */}
          <div className="glass-card">

            <h3>👤 Personalized Student Account</h3>

            <p>
              Keep your academic information, tasks, study plans, and
              personalized recommendations connected to your own account.
            </p>

          </div>


          {/* 9 */}
          <div className="glass-card">

            <h3>📈 AI Learning Insights</h3>

            <p>
              Receive intelligent insights based on your study activity and
              workload to help you improve your study habits over time.
            </p>

          </div>

        </div>

      </section>


      {/* =====================================================
          FEATURES
          ===================================================== */}

      <section id="features" className="features">

        <h2>Why Choose StudyFlow AI?</h2>

        <div className="feature-grid">
          <div className="glass-card"> <h3>🤖 AI-Powered</h3> <p> Intelligent AI features help you organize and understand your academic workload. </p> </div> <div className="glass-card"> <h3>🎯 Personalized</h3> <p> Get study recommendations and plans based on your own academic needs. </p> </div> <div className="glass-card"> <h3>📊 Smart Insights</h3> <p> Understand your workload and study patterns with intelligent academic insights. </p> </div>
<div className="glass-card">
  <h3>🧠 Stress Prediction</h3>
  <p>
    AI analyzes your academic workload to predict your stress level
    and help you manage study pressure.
  </p>
</div>

<div className="glass-card">
  <h3>💬 AI Study Companion</h3>
  <p>
    Talk with your AI study companion for support, guidance, and
    help whenever you feel overwhelmed.
  </p>
</div>

<div className="glass-card">
  <h3>📅 Smart Study Plans</h3>
  <p>
    AI reasoning creates personalized study plans based on your
    tasks, deadlines, priorities, and available time.
  </p>
</div>

<div className="glass-card">
  <h3>🔔 Smart Notifications</h3>
  <p>
    Receive timely reminders about upcoming deadlines, study tasks,
    and your daily academic workload.
  </p>
</div>

        </div>

      </section>

    </div>
  );
}

export default Home;