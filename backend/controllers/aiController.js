const pool = require("../config/database");
const { generatePlan } = require("../services/plannerService");

exports.generateStudyPlan = async (req, res) => {

    try {

        const { userId, availableHours } = req.body;

        const result = await pool.query(
            "SELECT * FROM tasks WHERE user_id=$1 AND status='Pending'",
            [userId]
        );

        const plan = generatePlan(
            result.rows,
            availableHours
        );

        res.json({
            success: true,
            plan
        });

    }
    catch (error) {

        console.log(error);

        res.status(500).json({
            success: false,
            message: "AI Planner failed"
        });

    }

};