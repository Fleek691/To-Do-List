// src/main.js
document.addEventListener('DOMContentLoaded', () => {
    const newTaskInput = document.getElementById('new-task');
    const addButton = document.getElementById('add-button');
    const taskList = document.getElementById('task-list');
    const statusMessage = document.getElementById('status-message');

    const renderTasks = (tasks) => {
        taskList.innerHTML = '';
        if (tasks.length === 0) {
            statusMessage.textContent = "No tasks yet! Add one above.";
        } else {
            statusMessage.textContent = "";
        }
        tasks.forEach(task => {
            const li = document.createElement('li');
            li.className = `task-item ${task.completed ? 'completed' : ''}`;
            li.setAttribute('data-id', task.id);

            const taskText = document.createElement('span');
            taskText.textContent = task.text;

            const deleteButton = document.createElement('button');
            deleteButton.textContent = 'Delete';
            deleteButton.className = 'delete-btn';

            li.appendChild(taskText);
            li.appendChild(deleteButton);
            taskList.appendChild(li);
        });
    };

    const addTask = () => {
        const taskText = newTaskInput.value.trim();
        if (taskText === "") {
            statusMessage.textContent = "Task cannot be empty!";
            return;
        }
        const task = {
            id: Date.now(),
            text: taskText,
            completed: false
        };
        tasks.push(task);
        newTaskInput.value = '';
        renderTasks(tasks);
    };

    const tasks = [];

    addButton.addEventListener('click', addTask);
    newTaskInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            addTask();
        }
    });

    taskList.addEventListener('click', (e) => {
        const li = e.target.closest('.task-item');
        if (!li) return;

        const docId = li.getAttribute('data-id');
        const isDeleteButton = e.target.classList.contains('delete-btn');

        if (isDeleteButton) {
            const index = tasks.findIndex(task => task.id == docId);
            if (index > -1) {
                tasks.splice(index, 1);
                renderTasks(tasks);
            }
        } else {
            const task = tasks.find(task => task.id == docId);
            if (task) {
                task.completed = !task.completed;
                renderTasks(tasks);
            }
        }
    });
});