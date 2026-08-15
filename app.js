let tasks = ["clean room", "pay bills"];

const taskManagerFunctions = require('./taskManager');

const fileHandlerFunctions = require('./fileHandler');

taskManagerFunctions.addTask(tasks,"walk dog");

taskManagerFunctions.listTasks(tasks);

fileHandlerFunctions.saveTasks('./tasks.json', tasks);

fileHandlerFunctions.loadTasks('./tasks.json');