import { useState } from "react";
import axios from "axios";
import "./ChatBot.css";

function ChatBot() {

    const [open, setOpen] = useState(false);
    const [message, setMessage] = useState("");
    const [messages, setMessages] = useState([
        {
            sender:"ai",
            text:"Hi 👋 I'm StudyFlow AI.\n\nHow can I help you today?"
        }
    ]);


    const sendMessage = async()=>{

        if(!message.trim()) return;


        const userMessage = {
            sender:"user",
            text:message
        };


        setMessages(prev=>[
            ...prev,
            userMessage
        ]);


        try{

            const response = await axios.post(
                "http://localhost:5000/api/chat",
                {
                    message
                }
            );


            setMessages(prev=>[
                ...prev,
                {
                    sender:"ai",
                    text:response.data.reply
                }
            ]);


        }
        catch(error){

            setMessages(prev=>[
                ...prev,
                {
                    sender:"ai",
                    text:"Sorry 😔 Something went wrong."
                }
            ]);

        }


        setMessage("");

    };



    return (

        <>


        {/* Floating Button */}

        <button 
            className="chat-button"
            onClick={()=>setOpen(!open)}
        >

            🤖

            <span>
                Ask Me Anything
            </span>

        </button>




        {
        open && (

        <div className="chat-box">


            <div className="chat-header">

                <h3>
                    🤖 StudyFlow AI
                </h3>


                <button
                    onClick={()=>setOpen(false)}
                >
                    ✖
                </button>

            </div>



            <div className="chat-body">


            {
                messages.map((msg,index)=>(

                    <div
                    key={index}
                    className={
                        msg.sender==="ai"
                        ?
                        "ai-message"
                        :
                        "user-message"
                    }
                    >

                    <p style={{whiteSpace:"pre-line"}}>
                        {msg.text}
                    </p>

                    </div>

                ))
            }


            </div>




            <div className="chat-input">


                <input

                value={message}

                onChange={
                    e=>setMessage(e.target.value)
                }

                placeholder="Ask anything..."

                />


                <button
                onClick={sendMessage}
                >
                    Send
                </button>


            </div>



        </div>

        )
        }


        </>

    );

}


export default ChatBot;