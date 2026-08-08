import streamlit as st
import pandas as pd
import pickle
import os


# ============================================================
# PAGE CONFIGURATION
# ============================================================

st.set_page_config(
    page_title="Student Stress Monitoring System",
    page_icon="🎓",
    layout="centered"
)


# ============================================================
# LOAD TRAINED MODEL
# ============================================================

MODEL_PATH = os.path.join(
    os.path.dirname(__file__),
    "stress_model_top10.pkl"
)

try:
    with open(MODEL_PATH, "rb") as file:
        model = pickle.load(file)

except Exception as e:
    st.error("Could not load the stress detection model.")
    st.exception(e)
    st.stop()


# ============================================================
# TITLE
# ============================================================

st.title("🎓 Student Stress Monitoring System")

st.write(
    "Please complete the following assessment to estimate "
    "your current stress level."
)

st.info(
    "This assessment provides an educational prediction based "
    "on the information entered. It is not a medical diagnosis."
)


# ============================================================
# TOP 10 FEATURE INPUTS
# ============================================================

st.header("📝 Stress Assessment")

st.write(
    "Please adjust each slider according to your current situation."
)


# ------------------------------------------------------------
# Blood Pressure
# ------------------------------------------------------------

blood_pressure = st.slider(
    "Blood Pressure",
    min_value=1,
    max_value=5,
    value=3
)


# ------------------------------------------------------------
# Sleep Quality
# ------------------------------------------------------------

sleep_quality = st.slider(
    "Sleep Quality",
    min_value=1,
    max_value=5,
    value=3
)


# ------------------------------------------------------------
# Extracurricular Activities
# ------------------------------------------------------------

extracurricular_activities = st.slider(
    "Extracurricular Activities",
    min_value=1,
    max_value=5,
    value=3
)


# ------------------------------------------------------------
# Bullying
# ------------------------------------------------------------

bullying = st.slider(
    "Bullying",
    min_value=1,
    max_value=5,
    value=3
)


# ------------------------------------------------------------
# Basic Needs
# ------------------------------------------------------------

basic_needs = st.slider(
    "Basic Needs",
    min_value=1,
    max_value=5,
    value=3
)


# ------------------------------------------------------------
# Teacher-Student Relationship
# ------------------------------------------------------------

teacher_student_relationship = st.slider(
    "Teacher-Student Relationship",
    min_value=1,
    max_value=5,
    value=3
)


# ------------------------------------------------------------
# Depression
# ------------------------------------------------------------

depression = st.slider(
    "Depression",
    min_value=0,
    max_value=27,
    value=5
)


# ------------------------------------------------------------
# Safety
# ------------------------------------------------------------

safety = st.slider(
    "Safety",
    min_value=1,
    max_value=5,
    value=3
)


# ------------------------------------------------------------
# Self-Esteem
# ------------------------------------------------------------

self_esteem = st.slider(
    "Self-Esteem",
    min_value=0,
    max_value=30,
    value=15
)


# ------------------------------------------------------------
# Anxiety Level
# ------------------------------------------------------------

anxiety_level = st.slider(
    "Anxiety Level",
    min_value=0,
    max_value=21,
    value=5
)


# ============================================================
# PREDICTION BUTTON
# ============================================================

st.divider()

predict_button = st.button(
    "🔍 Predict My Stress Level",
    use_container_width=True
)


# ============================================================
# PREDICTION
# ============================================================

if predict_button:

    # --------------------------------------------------------
    # Create input DataFrame
    # --------------------------------------------------------

    input_data = pd.DataFrame(
        [[
            blood_pressure,
            sleep_quality,
            extracurricular_activities,
            bullying,
            basic_needs,
            teacher_student_relationship,
            depression,
            safety,
            self_esteem,
            anxiety_level
        ]],
        columns=[
            "blood_pressure",
            "sleep_quality",
            "extracurricular_activities",
            "bullying",
            "basic_needs",
            "teacher_student_relationship",
            "depression",
            "safety",
            "self_esteem",
            "anxiety_level"
        ]
    )


    # --------------------------------------------------------
    # Make prediction
    # --------------------------------------------------------

    try:

        prediction = model.predict(input_data)[0]

    except Exception as e:

        st.error("Prediction failed.")
        st.exception(e)
        st.stop()


    # ========================================================
    # DISPLAY RESULT
    # ========================================================

    st.divider()

    st.header("📊 Student Stress Assessment Report")


    # ========================================================
    # LOW STRESS
    # ========================================================

    if prediction == 0:

        st.success(
            "🟢 Stress Level: 0 — Low / No Stress"
        )

        st.subheader("Description")

        st.write(
            "The student appears to have good emotional "
            "well-being and is managing daily activities effectively."
        )


        st.subheader("Possible Signs")

        st.markdown("""
        - Generally positive mood
        - Good concentration
        - Healthy sleeping habits
        - Balanced academic and social life
        """)


        st.subheader("Recommendations / Precautions")

        st.markdown("""
        - Continue maintaining healthy routines.
        - Get adequate sleep (7–9 hours).
        - Exercise regularly.
        - Maintain social connections.
        - Practice relaxation techniques when needed.
        """)


        st.subheader("Professional Help")

        st.write(
            "Not usually required unless symptoms develop or worsen."
        )


    # ========================================================
    # MODERATE STRESS
    # ========================================================

    elif prediction == 1:

        st.warning(
            "🟡 Stress Level: 1 — Moderate Stress"
        )

        st.subheader("Description")

        st.write(
            "The student may be experiencing noticeable stress "
            "that could affect academic performance and daily functioning."
        )


        st.subheader("Possible Signs")

        st.markdown("""
        - Difficulty concentrating
        - Irritability or mood changes
        - Fatigue
        - Sleep disturbances
        - Increased worry
        """)


        st.subheader("Recommendations / Precautions")

        st.markdown("""
        - Improve time management skills.
        - Take regular study breaks.
        - Practice mindfulness or breathing exercises.
        - Engage in hobbies and physical activities.
        - Talk with trusted friends, family members, or teachers.
        """)


        st.subheader("Professional Help")

        st.write(
            "Consider speaking with a school counselor or "
            "mental health professional if symptoms persist."
        )


    # ========================================================
    # HIGH STRESS
    # ========================================================

    else:

        st.error(
            "🔴 Stress Level: 2 — High Stress"
        )

        st.subheader("Description")

        st.write(
            "The student may be experiencing significant stress "
            "that requires attention and support."
        )


        st.subheader("Possible Signs")

        st.markdown("""
        - Persistent anxiety or sadness
        - Frequent headaches or fatigue
        - Severe sleep problems
        - Difficulty coping with responsibilities
        - Withdrawal from social activities
        """)


        st.subheader("Recommendations / Precautions")

        st.markdown("""
        - Reduce unnecessary workload where possible.
        - Seek support from family, teachers, or trusted adults.
        - Prioritize sleep, nutrition, and physical activity.
        - Avoid isolation and communicate concerns openly.
        - Use stress-management techniques regularly.
        """)


        st.subheader("Professional Help")

        st.write(
            "It is strongly recommended to consult a qualified "
            "mental health professional or counselor for further "
            "assessment and support."
        )


    # ========================================================
    # IMPORTANT NOTE
    # ========================================================

    st.divider()

    st.caption(
        "⚠️ Important Note: This system provides an educational "
        "prediction based on the entered data. It is not a "
        "substitute for professional medical diagnosis or treatment."
    )