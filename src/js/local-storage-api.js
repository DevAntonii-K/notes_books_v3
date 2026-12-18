export function saveTask(task) {
    const tasks = getTasks();
    tasks.push(task)
    localStorage.setItem('tasks', JSON.stringify(tasks))    
}

export function getTasks() {
    const tasks = JSON.parse(localStorage.getItem('tasks'));
    return tasks ? tasks : [];
}

export function deleteTask(itemId) {
    const tasks = getTasks();
    const filteredTasks = tasks.filter(({ id }) => id !== itemId);
    localStorage.setItem('tasks', JSON.stringify(filteredTasks))
}

export function saveTheme(theme) {
    localStorage.setItem('theme', theme)
}

export function getTheme() {
    return localStorage.getItem('theme')
}