function addTask(tasks, task){
    tasks.push(task);
    return tasks;
}

function listTasks(tasks){
    console.log(tasks);
}

module.exports = {addTask: addTask, listTasks: listTasks};