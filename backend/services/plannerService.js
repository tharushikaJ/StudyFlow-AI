function priorityWeight(priority) {
    switch (priority.toLowerCase()) {
        case "high":
            return 3;
        case "medium":
            return 2;
        case "low":
            return 1;
        default:
            return 1;
    }
}

function deadlineWeight(daysRemaining) {
    if (daysRemaining <= 2) return 5;
    if (daysRemaining <= 5) return 4;
    if (daysRemaining <= 10) return 3;
    if (daysRemaining <= 20) return 2;
    return 1;
}

function generatePlan(tasks, availableHours) {

    const today = new Date();

    const rankedTasks = tasks.map(task => {

        const deadline = new Date(task.deadline);

        const daysRemaining = Math.ceil(
            (deadline - today) / (1000 * 60 * 60 * 24)
        );

        const urgency =
            priorityWeight(task.priority) *
            deadlineWeight(daysRemaining);

        return {
            ...task,
            daysRemaining,
            urgency
        };

    });

    rankedTasks.sort((a, b) => b.urgency - a.urgency);

    const studyPlan = [];

    rankedTasks.forEach(task => {

        studyPlan.push({

            day: "Today",

            task: task.title,

            priority: task.priority,

            hours: Math.min(availableHours, 2),

            deadline: task.deadline,

            urgency: task.urgency

        });

    });

    return studyPlan;

}

module.exports = {
    generatePlan
};