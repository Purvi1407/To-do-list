document.getElementById('addTaskBtn').addEventListener('click', addTask);
document.getElementById('clearAllBtn').addEventListener('click', clearAllTasks);
document.getElementById('filterSelect').addEventListener('change', filterTasks);

window.onload = loadTasks;

function addTask() {
    const taskInput = document.getElementById('taskInput');
    const taskText = taskInput.value.trim();

    if (taskText === '') return;

    const li = document.createElement('li');
    li.className = 'task';

    const span = document.createElement('span');
    span.textContent = taskText;
    li.appendChild(span);

    const completeBtn = document.createElement('button');
    completeBtn.textContent = 'Complete';
    completeBtn.onclick = () => {
        span.classList.toggle('completed');
        saveTasks();
    };
    li.appendChild(completeBtn);

    const editBtn = document.createElement('button');
    editBtn.textContent = 'Edit';
    editBtn.onclick = () => {
        const newTask = prompt('Edit your task:', span.textContent);
        if (newTask) {
            span.textContent = newTask;
            saveTasks();
        }
    };
    li.appendChild(editBtn);

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Delete';
    deleteBtn.onclick = () => {
        li.remove();
        saveTasks();
    };
    li.appendChild(deleteBtn);

    document.getElementById('taskList').appendChild(li);
    taskInput.value = '';
    saveTasks();
}

function saveTasks() {
    const tasks = [];
    document.querySelectorAll('#taskList .task').forEach(li => {
        tasks.push({
            text: li.querySelector('span').textContent,
            completed: li.querySelector('span').classList.contains('completed')
        });
    });
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function loadTasks() {
    const tasks = JSON.parse(localStorage.getItem('tasks')) || [];
    tasks.forEach(task => {
        const li = document.createElement('li');
        li.className = 'task';

        const span = document.createElement('span');
        span.textContent = task.text;
        if (task.completed) span.classList.add('completed');
        li.appendChild(span);

        const completeBtn = document.createElement('button');
        completeBtn.textContent = 'Complete';
        completeBtn.onclick = () => {
            span.classList.toggle('completed');
            saveTasks();
        };
        li.appendChild(completeBtn);

        const editBtn = document.createElement('button');
        editBtn.textContent = 'Edit';
        editBtn.onclick = () => {
            const newTask = prompt('Edit your task:', span.textContent);
            if (newTask) {
                span.textContent = newTask;
                saveTasks();
            }
        };
        li.appendChild(editBtn);

        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'Delete';
        deleteBtn.onclick = () => {
            li.remove();
            saveTasks();
        };
        li.appendChild(deleteBtn);

        document.getElementById('taskList').appendChild(li);
    });
}

function clearAllTasks() {
    if (confirm('Are you sure you want to delete all tasks?')) {
        document.getElementById('taskList').innerHTML = '';
        localStorage.removeItem('tasks');
    }
}

function filterTasks() {
    const filter = document.getElementById('filterSelect').value;
    const tasks = document.querySelectorAll('#taskList .task');

    tasks.forEach(task => {
        const completed = task.querySelector('span').classList.contains('completed');
        if (filter === 'all' || (filter === 'completed' && completed) || (filter === 'pending' && !completed)) {
            task.style.display = 'flex';
        } else {
            task.style.display = 'none';
        }
    });
}
