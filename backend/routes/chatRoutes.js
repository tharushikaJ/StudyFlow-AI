const express = require("express");
const router = express.Router();

const {
    getAIResponse
} = require("../services/groqService");


router.post("/", async(req,res)=>{

    try {

        const { message } = req.body;


        if(!message){

            return res.status(400)
            .json({
                message:"Message required"
            });

        }


        const reply =
        await getAIResponse(message);


        res.json({
            reply
        });


    }
    catch(error){

        console.log(
            "Chat Route Error:",
            error.message
        );


        res.status(500)
        .json({
            message:"Chat service failed"
        });

    }

});


module.exports = router;