const express=require("express");

const router=express.Router();


const {
generateStudyPlan
}=require("../services/aiService");




router.post("/generate", async (req, res) => {

    console.log("✅ AI route reached");

try{


const tasks=req.body.tasks;


const result =
await generateStudyPlan(tasks);



res.json({

plan:result

});


}

catch(error){

res.status(500).json({

message:"AI failed"

});


}


});


module.exports=router;