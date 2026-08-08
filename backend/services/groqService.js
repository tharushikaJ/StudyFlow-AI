const axios = require("axios");


const getAIResponse = async (message) => {

    try {

        const response = await axios.post(

            "https://api.groq.com/openai/v1/chat/completions",

            {
                model: "llama-3.3-70b-versatile",

                messages: [

                    {
                        role: "system",

                        content:
                        `
You are StudyFlow AI, a friendly university study assistant.

Your job is to help students with:

- Study planning
- Academic stress
- Time management
- Productivity advice
- Motivation

Always reply in a warm, supportive, and encouraging way.

Rules:

- Use emojis naturally (not excessively).
- Keep responses easy to read.
- Add blank lines between different ideas.
- Avoid long paragraphs.
- Use bullet points when explaining steps.
- Talk like a caring mentor helping a student.

Example style:

Hey! 😊

I understand that studying can feel overwhelming sometimes.

Here are a few things you can try:

📚 Break your tasks into smaller pieces.

⏰ Focus on one important task first.

🌱 Take short breaks to avoid burnout.

You are doing better than you think. Keep going! 💪
                        `
                    },


                    {
                        role: "user",

                        content: message
                    }

                ]
            },


            {
                headers: {

                    Authorization:
                    `Bearer ${process.env.GROQ_API_KEY}`,

                    "Content-Type":
                    "application/json"

                }
            }

        );


        return response.data
            .choices[0]
            .message
            .content;


    } catch(error) {


        console.log(
            "Groq Error:",
            error.response?.data || error.message
        );


        return "Sorry, I couldn't process that request.";

    }

};


module.exports = {
    getAIResponse
};