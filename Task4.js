document.addEventListener('DOMContentLoaded', function() {
    const taskInput = document.getElementById('task-input');
    const taskDatetime = document.getElementById('task-datetime');
    const addTaskBtn = document.getElementById('add-task-btn');
    const taskList = document.getElementById('task-list');

    addTaskBtn.addEventListener('click', addTask);

    function addTask() {
        const taskText = taskInput.value.trim();
        const taskDateTime = taskDatetime.value;

        if (taskText !== '') {
            const task = document.createElement('li');
            task.classList.add('task');

            const taskSpan = document.createElement('span');
            taskSpan.textContent = '${taskText} - ${taskDateTime}';

            const taskActions = document.createElement('div');
            taskActions.classList.add('task-actions');

            const completeBtn = document.createElement('button');
            completeBtn.textContent = 'Complete';
            completeBtn.onclick = function() {
                task.classList.toggle('completed');
            };

            const editBtn = document.createElement('button');
            editBtn.textContent = 'Edit';
            editBtn.classList.add('edit-btn');
            editBtn.onclick = function() {
                const newTaskText = prompt('Enter new task text:', taskText);
                if (newTaskText !== null) {
                    taskSpan.textContent = '${newTaskText} - ${taskDateTime}';
                }
            };

            const deleteBtn = document.createElement('button');
            deleteBtn.textContent = 'Delete';
            deleteBtn.classList.add('delete-btn');
            deleteBtn.onclick = function() {
                taskList.removeChild(task);
            };

            taskActions.appendChild(completeBtn);
            taskActions.appendChild(editBtn);
            taskActions.appendChild(deleteBtn);

            task.appendChild(taskSpan);
            task.appendChild(taskActions);