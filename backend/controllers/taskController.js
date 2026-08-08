const pool = require("../config/database");


// CREATE TASK
exports.createTask = async(req,res)=>{

    try{

        const {
            user_id,
            title,
            description,
            deadline,
            priority
        } = req.body;


        const task = await pool.query(
            `
            INSERT INTO tasks
            (user_id,title,description,deadline,priority)
            VALUES($1,$2,$3,$4,$5)
            RETURNING *
            `,
            [
                user_id,
                title,
                description,
                deadline,
                priority
            ]
        );


        res.status(201).json(task.rows[0]);

    }
    catch(error){

        console.log(error);

        res.status(500).json({
            message:"Task creation failed"
        });

    }

};




// GET USER TASKS
exports.getTasks = async(req,res)=>{

    try{

        const {user_id}=req.params;


        const tasks = await pool.query(
            `
            SELECT * FROM tasks
            WHERE user_id=$1
            ORDER BY deadline ASC
            `,
            [user_id]
        );


        res.json(tasks.rows);


    }
    catch(error){

        console.log(error);

        res.status(500).json({
            message:"Cannot fetch tasks"
        });

    }

};




// DELETE TASK

exports.deleteTask = async(req,res)=>{

    try{

        const {id}=req.params;


        await pool.query(
            "DELETE FROM tasks WHERE id=$1",
            [id]
        );


        res.json({
            message:"Task deleted"
        });


    }
    catch(error){

        console.log(error);

        res.status(500).json({
            message:"Delete failed"
        });

    }

};