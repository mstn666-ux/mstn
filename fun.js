document.addEventListener('DOMContentLoaded', loadTasks);

const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');
const taskCount = document.getElementById('taskCount');
const clearAllBtn = document.getElementById('clearAllBtn');

addTaskBtn.addEventListener('click', () => addTask());
clearAllBtn.addEventListener('click', clearAll);

// Allow pressing "Enter" to add task
taskInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addTask();
});

function addTask(text = null, completed = false) {
    const taskText = text || taskInput.value.trim();
    if (taskText === '') return;

    const li = document.createElement('li');
    if (completed) li.classList.add('completed');

    li.innerHTML = `
        <span>${taskText}</span>
        <div class="btn-group">
            <button class="complete-btn">✓</button>
            <button class="delete-btn">✕</button>
        </div>
    `;

    // Event Listeners for buttons
    li.querySelector('.delete-btn').addEventListener('click', () => {
        li.remove();
        saveAndUpdate();
    });

    li.querySelector('.complete-btn').addEventListener('click', () => {
        li.classList.toggle('completed');
        saveAndUpdate();
    });

    taskList.appendChild(li);
    if (!text) taskInput.value = ''; // Clear input if it's a new manual entry
    
    saveAndUpdate();
}

function updateCounter() {
    const total = document.querySelectorAll('li').length;
    const completed = document.querySelectorAll('li.completed').length;
    const remaining = total - completed;
    
    taskCount.textContent = `${remaining} task${remaining !== 1 ? 's' : ''} remaining`;
}

function saveTasks() {
    const tasks = [];
    document.querySelectorAll('li').forEach(li => {
        tasks.push({
            text: li.querySelector('span').textContent,
            completed: li.classList.contains('completed')
        });
    });
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function saveAndUpdate() {
    saveTasks();
    updateCounter();
}

function loadTasks() {
    const tasks = JSON.parse(localStorage.getItem('tasks')) || [];
    tasks.forEach(task => addTask(task.text, task.completed));
    updateCounter();
}

function clearAll() {
    if (confirm('Clear all tasks?')) {
        taskList.innerHTML = '';
        saveAndUpdate();
    }
}